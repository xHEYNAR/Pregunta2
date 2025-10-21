import { obtenerRangosEdad } from "../../services/rangoEdadService";
import { obtenerDificultades } from "../../services/dificultadService";

import React, { useState, useEffect, useRef } from "react";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css";
import "/src/styles/InteractiveQuestionForm.css";

const InteractiveQuestionForm = ({ question, onChange }) => {
  const [title, setTitle] = useState(question.title || "");
  const [answers, setAnswers] = useState(question.answers || []);

  const [selectedImageExplanation, setSelectedImageExplanation] =
    useState(null);
  const [selectedImageQuestion, setSelectedImageQuestion] = useState(null);
  const [imageSize, setImageSize] = useState("100px");
  const [imageRotation, setImageRotation] = useState(0);
  const [mirrorHorizontal, setMirrorHorizontal] = useState(false);
  const [mirrorVertical, setMirrorVertical] = useState(false);
  const [showSizeInput, setShowSizeInput] = useState(false);
  const [duplicatedImages, setDuplicatedImages] = useState([]);

  const [rangosEdad, setRangosEdad] = useState([]);
  const [dificultades, setDificultades] = useState([]);

  //Acciones para la respuesta secuencia
  const [selectedAnswerImage, setSelectedAnswerImage] = useState(null);
  const [answerImageRotation, setAnswerImageRotation] = useState(0);
  const [answerMirrorHorizontal, setAnswerMirrorHorizontal] = useState(false);
  const [answerMirrorVertical, setAnswerMirrorVertical] = useState(false);
  const [duplicatedAnswerImages, setDuplicatedAnswerImages] = useState([]);
  const [imageActionHistory, setImageActionHistory] = useState([]);
  const [answerImages, setAnswerImages] = useState([]);

  // ✅ MODIFICADO: Estado para el rango de edad seleccionado
  const [selectedAgeRange, setSelectedAgeRange] = useState(
    question.ageRange || null
  );

  // ✅ NUEVO: Estado para la dificultad específica (fácil, intermedio, difícil)
  const [specificDifficulty, setSpecificDifficulty] = useState(
    question.specificDifficulty || null
  );

  const [originalImageExplanation, setOriginalImageExplanation] =
    useState(null);
  const [originalImageQuestion, setOriginalImageQuestion] = useState(null);

  // ✅ MODIFICADO: Configuración de dificultades con rangos de edad y niveles de dificultad
  const difficultyOptions = rangosEdad.map((rango) => ({
    ageRange: rango.id, // ← asegúrate que este sea número
    label: rango.label,
    color: "#aaa",
    bgColor: "#f9f9f9",
    levels: dificultades.map((dif) => ({
      value: dif.id, // también asegúrate que los ID sean tipo `number`
      label: dif.label,
      color: "#ccc",
    })),
  }));

  // al principio de InteractiveQuestionForm:
  const [history, setHistory] = useState({
    question: [],
    explanation: [],
    answer: [], // Añadido para el historial de acciones de respuesta
  });
  const historyStorageKey = `ANSWER_HISTORY_${question.id}`;
  const questionHistoryKey = `QUESTION_HISTORY_${question.id}`;
  const explanationHistoryKey = `EXPLANATION_HISTORY_${question.id}`;
  const baseImageKey = `BASE_IMAGE_${question.id}`;
  const duplicatedImagesKey = `DUPLICATED_IMAGES_${question.id}`;

  const [transitions, setTransitions] = useState({
    question: {},
    explanation: {},
    answer: {}, // Añadido para transiciones de respuesta
  });

  const [prediction, setPrediction] = useState({
    question: null,
    explanation: null,
    answer: null, // Añadido para predicción de respuesta
  });

  const { quill: quillExplanation, quillRef: quillExplanationRef } = useQuill();
  const { quill: quillQuestion, quillRef: quillQuestionRef } = useQuill();
  const { quill: quillAnswerExplanation, quillRef: quillAnswerExplanationRef } =
    useQuill();

  useEffect(() => {
    const baseImageSaved = localStorage.getItem(baseImageKey);
    const duplicatedImagesSaved = localStorage.getItem(duplicatedImagesKey);

    if (baseImageSaved) {
      try {
        setSelectedAnswerImage(JSON.parse(baseImageSaved));
        console.log("✅ Imagen base restaurada desde localStorage");
      } catch (err) {
        console.error("❌ Error al restaurar imagen base:", err);
      }
    }

    if (duplicatedImagesSaved) {
      try {
        const parsed = JSON.parse(duplicatedImagesSaved);
        if (Array.isArray(parsed)) {
          setDuplicatedAnswerImages(parsed);
          console.log("✅ Imágenes duplicadas restauradas:", parsed);
        }
      } catch (err) {
        console.error("❌ Error al restaurar imágenes duplicadas:", err);
      }
    }
  }, [baseImageKey, duplicatedImagesKey]);

  useEffect(() => {
    if (selectedAnswerImage) {
      localStorage.setItem(baseImageKey, JSON.stringify(selectedAnswerImage));
    }
  }, [selectedAnswerImage, baseImageKey]);

  useEffect(() => {
    localStorage.setItem(
      duplicatedImagesKey,
      JSON.stringify(duplicatedAnswerImages)
    );
  }, [duplicatedAnswerImages, duplicatedImagesKey]);

  useEffect(() => {
    const saved = localStorage.getItem(questionHistoryKey);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        setHistory((prev) => ({
          ...prev,
          question: parsed,
        }));
        console.log(
          "✅ Historial de QUESTION restaurado desde localStorage:",
          parsed
        );
      }
    } catch (err) {
      console.error("❌ Error al restaurar historial de QUESTION", err);
    }
  }, [questionHistoryKey]);

  useEffect(() => {
    const saved = localStorage.getItem(explanationHistoryKey);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        setHistory((prev) => ({
          ...prev,
          explanation: parsed,
        }));
        console.log(
          "✅ Historial de EXPLANATION restaurado desde localStorage:",
          parsed
        );
      }
    } catch (err) {
      console.error("❌ Error al restaurar historial de EXPLANATION", err);
    }
  }, [explanationHistoryKey]);

  useEffect(() => {
    const saved = localStorage.getItem(historyStorageKey);
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        setHistory((prev) => {
          const newHistory = {
            ...prev,
            answer: parsed,
          };
          console.log("✅ Historial restaurado desde localStorage:", parsed);
          return newHistory;
        });
      }
    } catch (err) {
      console.error("❌ Error al restaurar historial de respuesta", err);
    }
  }, [historyStorageKey]);

  //Guardar en el local storage los historiales

  useEffect(() => {
    localStorage.setItem(questionHistoryKey, JSON.stringify(history.question));
    console.log("💾 Historial de QUESTION guardado:", history.question);
  }, [history.question, questionHistoryKey]);

  useEffect(() => {
    localStorage.setItem(
      explanationHistoryKey,
      JSON.stringify(history.explanation)
    );
    console.log("💾 Historial de EXPLANATION guardado:", history.explanation);
  }, [history.explanation, explanationHistoryKey]);
  useEffect(() => {
    localStorage.setItem(historyStorageKey, JSON.stringify(history.answer));
    console.log("💾 Historial actualizado:", history.answer);
  }, [history.answer, historyStorageKey]);

  useEffect(() => {
    const fetchDatos = async () => {
      try {
        const [rangos, difs] = await Promise.all([
          obtenerRangosEdad(),
          obtenerDificultades(),
        ]);

        // ✅ Formatea los rangos de edad
        const rangosFormateados = rangos.map((r) => ({
          id: r.id,
          label: `${r.edad_minima} - ${r.edad_maxima} años`,
          value: r.id,
        }));

        // ✅ Solo usamos el nombre en la dificultad
        const dificultadesFormateadas = difs.map((d) => ({
          id: d.id,
          label: d.nombre,
          value: d.id,
        }));

        setRangosEdad(rangosFormateados);
        setDificultades(dificultadesFormateadas);
      } catch (error) {
        console.error("❌ Error al cargar rangos o dificultades:", error);
      }
    };

    fetchDatos();
  }, []);

  useEffect(() => {
    if (!quillExplanation) return;

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.tagName === "IMG") {
            const currentWidth = node.style.width || node.getAttribute("style");
            if (!currentWidth) {
              node.setAttribute("style", "width: 150px;");
            }
          }
        });

        // Verifica si se ha insertado la primera imagen
        const imgs = quillExplanation.root.querySelectorAll("img");
        if (imgs.length === 1 && !originalImageExplanation) {
          const firstImage = imgs[0];
          firstImage.classList.add("original-highlight");
          setOriginalImageExplanation(firstImage);
          console.log(
            "✅ Imagen original en EXPLICACIÓN establecida automáticamente"
          );
        }
      });
    });

    observer.observe(quillExplanation.root, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [quillExplanation, originalImageExplanation]);

  useEffect(() => {
    if (!quillQuestion) return;

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.tagName === "IMG") {
            const currentWidth = node.style.width || node.getAttribute("style");
            if (!currentWidth) {
              node.setAttribute("style", "width: 150px;");
            }
          }
        });

        // Verifica si se ha insertado la primera imagen
        const imgs = quillQuestion.root.querySelectorAll("img");
        if (imgs.length === 1 && !originalImageQuestion) {
          const firstImage = imgs[0];
          firstImage.classList.add("original-highlight");
          setOriginalImageQuestion(firstImage);
          console.log(
            "✅ Imagen original en PREGUNTA establecida automáticamente"
          );
        }
      });
    });

    observer.observe(quillQuestion.root, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, [quillQuestion, originalImageQuestion]);

  useEffect(() => {
    if (quillExplanation) {
      // ① inyecta sin saneamiento para conservar transform, width, etc.
      quillExplanation.root.innerHTML = question.explanation || "";
      // ② suscríbete a cambios para seguir guardando el HTML completo
      quillExplanation.on("text-change", () => {
        onChange(question.id, {
          explanation: quillExplanation.root.innerHTML,
        });
      });
    }
    if (quillQuestion) {
      quillQuestion.root.innerHTML = question.questionText || "";
      quillQuestion.on("text-change", () => {
        onChange(question.id, {
          questionText: quillQuestion.root.innerHTML,
        });
      });
    }
  }, [quillExplanation, quillQuestion]);

  useEffect(() => {
    if (quillAnswerExplanation) {
      quillAnswerExplanation.clipboard.dangerouslyPasteHTML(
        question.answerExplanation || ""
      );
      quillAnswerExplanation.on("text-change", () => {
        onChange(question.id, {
          answerExplanation: quillAnswerExplanation.root.innerHTML,
        });
      });
    }
  }, [quillAnswerExplanation]);

  // sustituye los dos useEffect que hacían el console.log por este único:
  useEffect(() => {
    if (!quillExplanation && !quillQuestion) return;

    // pequeño retardo para dejar que Quill renderice las imágenes
    setTimeout(() => {
      // —— Imágenes en la explicación ——
      if (quillExplanation) {
        const imgs = quillExplanation.root.querySelectorAll("img");
        imgs.forEach((img, i) => {
          const style = img.getAttribute("style") || "";
          const widthMatch = /width\s*:\s*([\w%]+)/.exec(style);
          const transformMatch = /transform\s*:\s*([^;]+)/.exec(style);

          // fallback automático si no existe estilo inline
          const width = widthMatch ? widthMatch[1] : img.style.width || "auto";
          const rotation = transformMatch
            ? transformMatch[1]
            : img.style.transform || "none";

          console.log(
            `📐 Imagen en explicación #${
              i + 1
            } tiene tamaño: ${width} y rotación: ${rotation}`
          );
        });
      }

      // —— Imágenes en la pregunta ——
      if (quillQuestion) {
        const imgs = quillQuestion.root.querySelectorAll("img");
        imgs.forEach((img, i) => {
          const style = img.getAttribute("style") || "";
          const widthMatch = /width\s*:\s*([\w%]+)/.exec(style);
          const transformMatch = /transform\s*:\s*([^;]+)/.exec(style);

          const width = widthMatch ? widthMatch[1] : img.style.width || "auto";
          const rotation = transformMatch
            ? transformMatch[1]
            : img.style.transform || "none";

          console.log(
            `📐 Imagen en pregunta #${
              i + 1
            } tiene tamaño: ${width} y rotación: ${rotation}`
          );
        });
      }
    }, 100);
  }, [
    quillExplanation,
    quillQuestion,
    question.explanation,
    question.questionText,
  ]);

  useEffect(() => {
    if (!quillExplanation) return;

    const handleClick = (e) => {
      if (e.target.tagName === "IMG") {
        if (!originalImageExplanation) {
          e.target.classList.add("original-highlight");
          setOriginalImageExplanation(e.target);
        }

        if (e.target === originalImageExplanation) {
          const allImages = quillExplanation.root.querySelectorAll("img");
          const lastImage = allImages[allImages.length - 1];
          const targetImage = lastImage || e.target;

          setSelectedImageExplanation(targetImage);
          setSelectedImageQuestion(null); // Asegura que no esté activa la otra

          setImageSize(targetImage.style.width || "250px");

          const currentTransform = targetImage.style.transform || "";
          const rotationMatch = /rotate\((-?\d+)deg\)/.exec(currentTransform);
          const scaleXMatch = /scaleX\((-?\d+(?:\.\d+)?)\)/.exec(
            currentTransform
          );
          const scaleYMatch = /scaleY\((-?\d+(?:\.\d+)?)\)/.exec(
            currentTransform
          );

          let currentRotation = rotationMatch ? parseInt(rotationMatch[1]) : 0;
          currentRotation = (currentRotation + 360) % 360;

          setImageRotation(currentRotation);
          setMirrorHorizontal(
            scaleXMatch ? parseFloat(scaleXMatch[1]) === -1 : false
          );
          setMirrorVertical(
            scaleYMatch ? parseFloat(scaleYMatch[1]) === -1 : false
          );
          setShowSizeInput(true);
        } else {
          setSelectedImageExplanation(null);
          setShowSizeInput(false);
        }
      } else {
        setSelectedImageExplanation(null);
        setShowSizeInput(false);
      }
    };

    quillExplanation.root.addEventListener("click", handleClick);
    return () =>
      quillExplanation.root.removeEventListener("click", handleClick);
  }, [quillExplanation, originalImageExplanation]);

  useEffect(() => {
    if (!quillQuestion) return;

    const handleClick = (e) => {
      if (e.target.tagName === "IMG") {
        if (!originalImageQuestion) {
          e.target.classList.add("original-highlight");
          setOriginalImageQuestion(e.target);
        }

        if (e.target === originalImageQuestion) {
          const imgs = quillQuestion.root.querySelectorAll("img");
          const lastImg = imgs[imgs.length - 1];
          const target = lastImg || e.target;

          setSelectedImageQuestion(target);
          setSelectedImageExplanation(null); // Asegura que no esté activa la otra

          setImageSize(target.style.width || "250px");

          const currentTransform = target.style.transform || "";
          const rotationMatch = /rotate\((-?\d+)deg\)/.exec(currentTransform);
          const scaleXMatch = /scaleX\((-?\d+(?:\.\d+)?)\)/.exec(
            currentTransform
          );
          const scaleYMatch = /scaleY\((-?\d+(?:\.\d+)?)\)/.exec(
            currentTransform
          );

          let currentRotation = rotationMatch ? parseInt(rotationMatch[1]) : 0;
          currentRotation = (currentRotation + 360) % 360;

          setImageRotation(currentRotation);
          setMirrorHorizontal(
            scaleXMatch ? parseFloat(scaleXMatch[1]) === -1 : false
          );
          setMirrorVertical(
            scaleYMatch ? parseFloat(scaleYMatch[1]) === -1 : false
          );
          setShowSizeInput(true);
        } else {
          setSelectedImageQuestion(null);
          setShowSizeInput(false);
        }
      } else {
        setSelectedImageQuestion(null);
        setShowSizeInput(false);
      }
    };

    quillQuestion.root.addEventListener("click", handleClick);
    return () => quillQuestion.root.removeEventListener("click", handleClick);
  }, [quillQuestion, originalImageQuestion]);

  useEffect(() => {
    console.log("Historial de acciones:", imageActionHistory);
  }, [imageActionHistory]);

  // Función para eliminar la última imagen duplicada
  const eliminarUltimaImagenDuplicada = () => {
    if (duplicatedAnswerImages.length > 0) {
      // Eliminar la última imagen duplicada
      const updatedDuplicatedImages = duplicatedAnswerImages.slice(0, -1);
      setDuplicatedAnswerImages(updatedDuplicatedImages);
      console.log("Última imagen duplicada eliminada");

      // Actualizar los estados (usando la última imagen duplicada)
      const lastImg =
        updatedDuplicatedImages[updatedDuplicatedImages.length - 1];
      const style = lastImg ? lastImg.style : "";

      const rotationMatch = /rotate\((-?\d+)deg\)/.exec(style);
      const scaleXMatch = /scaleX\((-?\d+(?:\.\d+)?)\)/.exec(style);
      const scaleYMatch = /scaleY\((-?\d+(?:\.\d+)?)\)/.exec(style);

      const newRotation = rotationMatch ? parseInt(rotationMatch[1]) : 0;
      const newMirrorH = scaleXMatch
        ? parseFloat(scaleXMatch[1]) === -1
        : false;
      const newMirrorV = scaleYMatch
        ? parseFloat(scaleYMatch[1]) === -1
        : false;

      setAnswerImageRotation(newRotation);
      setAnswerMirrorHorizontal(newMirrorH);
      setAnswerMirrorVertical(newMirrorV);
    } else {
      console.log("No hay imágenes duplicadas para eliminar");
    }

    // Actualizar el historial de acciones
    setHistory((prev) => {
      const updated = [...prev.answer];
      if (updated.length > 0) {
        updated.pop(); // Elimina la última acción en el historial
        console.log("📜 Historial de respuestas actualizado:", updated);
      } else {
        console.log("⚠️ No hay más acciones en el historial de respuestas");
      }

      return {
        ...prev,
        answer: updated, // Actualizamos el historial con la acción eliminada
      };
    });
  };

  const duplicateAnswerImage = (rotation, mirrorH, mirrorV) => {
    if (!selectedAnswerImage) return;

    const newImage = {
      src: selectedAnswerImage,
      rotation,
      mirrorH,
      mirrorV,
      width: imageSize || "100px", // ✅ obligatorio
    };

    setDuplicatedAnswerImages((prev) => {
      const updated = [...prev, newImage];

      // ✅ guardar en localStorage al instante
      localStorage.setItem(
        `DUPLICATED_IMAGES_${question.id}`,
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  // Función para manejar el cambio de imagen de respuesta
  const handleAnswerImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setSelectedAnswerImage(reader.result);

      // 🧠 Notifica al padre la vista previa + guarda la respuesta base
      onChange(question.id, {
        selectedAnswerImage: reader.result,
        answers: [
          {
            baseImage: file,
            transform: [],
            esSecuencia: false,
          },
        ],
      });
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  // Función para rotar la imagen de respuesta hacia la izquierda
  const rotateAnswerImageLeft = () => {
    const newRotation = (answerImageRotation - 90 + 360) % 360;
    setAnswerImageRotation(newRotation);
    duplicateAnswerImage(
      newRotation,
      answerMirrorHorizontal,
      answerMirrorVertical
    );

    // Guardamos la acción en el historial
    recordAction("CRI", "answer"); // Acción para giro a la izquierda
  };

  const rotateAnswerImageRight = () => {
    const newRotation = (answerImageRotation + 90) % 360;
    setAnswerImageRotation(newRotation);
    duplicateAnswerImage(
      newRotation,
      answerMirrorHorizontal,
      answerMirrorVertical
    );

    // Guardamos la acción en el historial
    recordAction("CRD", "answer"); // Acción para giro a la derecha
  };

  // Función para activar/desactivar el efecto espejo horizontal
  const toggleAnswerImageMirrorHorizontal = () => {
    const newMirrorH = !answerMirrorHorizontal;
    setAnswerMirrorHorizontal(newMirrorH);
    duplicateAnswerImage(answerImageRotation, newMirrorH, answerMirrorVertical);

    // Guardamos la acción en el historial
    recordAction("CEAH", "answer"); // Acción para espejo horizontal
  };

  // Función para activar/desactivar el efecto espejo vertical
  const toggleAnswerImageMirrorVertical = () => {
    const newMirrorV = !answerMirrorVertical;
    setAnswerMirrorVertical(newMirrorV);
    duplicateAnswerImage(
      answerImageRotation,
      answerMirrorHorizontal,
      newMirrorV
    );

    // Guardamos la acción en el historial
    recordAction("CEAV", "answer"); // Acción para espejo vertical
  };

  const eliminarUltimaImagen = (editorType) => {
    let quillInstance;

    // Determina el editor correspondiente según el tipo
    if (editorType === "explanation") {
      quillInstance = quillExplanation;
    } else if (editorType === "question") {
      quillInstance = quillQuestion;
    } else if (editorType === "answer") {
      quillInstance = quillAnswerExplanation;
    } else {
      console.log(`Editor no reconocido: ${editorType}`);
      return;
    }

    if (!quillInstance) return;

    // Seleccionamos todas las imágenes del editor
    const imgs = quillInstance.root.querySelectorAll("img");
    if (imgs.length === 0) return;

    // Eliminamos la última imagen
    const lastImg = imgs[imgs.length - 1];
    lastImg.remove();

    // Actualizamos las imágenes restantes
    const updatedImgs = quillInstance.root.querySelectorAll("img");

    if (updatedImgs.length > 0) {
      const last = updatedImgs[updatedImgs.length - 1];
      const style = last.getAttribute("style") || "";

      // Leer las transformaciones aplicadas a la última imagen
      const rotationMatch = /rotate\((-?\d+)deg\)/.exec(style);
      const scaleXMatch = /scaleX\((-?\d+(?:\.\d+)?)\)/.exec(style);
      const scaleYMatch = /scaleY\((-?\d+(?:\.\d+)?)\)/.exec(style);

      const newRotation = rotationMatch ? parseInt(rotationMatch[1]) : 0;
      const newMirrorH = scaleXMatch
        ? parseFloat(scaleXMatch[1]) === -1
        : false;
      const newMirrorV = scaleYMatch
        ? parseFloat(scaleYMatch[1]) === -1
        : false;

      // Actualizamos los estados dependiendo del tipo de editor
      if (editorType === "explanation") {
        setSelectedImageExplanation(last);
        setOriginalImageExplanation(last);
        setImageRotation((newRotation + 360) % 360);
        setMirrorHorizontal(newMirrorH);
        setMirrorVertical(newMirrorV);
      } else if (editorType === "question") {
        setSelectedImageQuestion(last);
        setOriginalImageQuestion(last);
        setImageRotation((newRotation + 360) % 360);
        setMirrorHorizontal(newMirrorH);
        setMirrorVertical(newMirrorV);
      } else if (editorType === "answer") {
        setSelectedAnswerImage(last);
        setImageRotation((newRotation + 360) % 360);
        setMirrorHorizontal(newMirrorH);
        setMirrorVertical(newMirrorV);
      }
    } else {
      // Si no quedan imágenes, limpiamos la selección
      if (editorType === "explanation") {
        setSelectedImageExplanation(null);
        setOriginalImageExplanation(null);
      } else if (editorType === "question") {
        setSelectedImageQuestion(null);
        setOriginalImageQuestion(null);
      } else if (editorType === "answer") {
        setSelectedAnswerImage(null); // Para el editor de respuesta
      }

      setImageRotation(0);
      setMirrorHorizontal(false);
      setMirrorVertical(false);
    }

    // Actualizamos el contenido del editor correspondiente
    onChange(question.id, {
      [editorType === "explanation"
        ? "explanation"
        : editorType === "question"
        ? "questionText"
        : "answerExplanation"]: quillInstance.root.innerHTML,
    });

    // ✅ Actualiza historial
    setHistory((prev) => {
      const updated = [...prev[editorType]];
      if (updated.length > 0) {
        const removed = updated.pop();
        console.log(
          `❌ Imagen eliminada de ${editorType} ➜ acción borrada del historial: ${removed}`
        );
        console.log("📜 Historial actualizado para", editorType, ":", updated);
      } else {
        console.log(`⚠️ No hay más acciones en historial de ${editorType}`);
      }

      // Registrar la eliminación de la imagen en el historial
      if (editorType === "answer") {
        // Añadir una acción de eliminación ("DEL") en el historial de respuestas
        updated.push("DEL");
      }

      return {
        ...prev,
        [editorType]: updated,
      };
    });
  };

  function recordAction(actionCode, editorType) {
    console.log(`✅ Acción registrada: ${actionCode} en editor: ${editorType}`);

    setHistory((prev) => {
      const nextHistory = {
        ...prev,
        [editorType]: [...(prev[editorType] || []), actionCode],
      };
      const updatedEditorHistory = nextHistory[editorType];
      console.log(
        `📜 Nuevo historial para ${editorType}:`,
        updatedEditorHistory
      );

      // Actualizamos transiciones con estado previo
      if ((prev[editorType] || []).length >= 2) {
        const key = `${prev[editorType][prev[editorType].length - 2]},${
          prev[editorType][prev[editorType].length - 1]
        }`;
        setTransitions((prevTransitions) => {
          const currentMap = { ...prevTransitions[editorType] };
          const bucket = currentMap[key] || {};

          const updatedBucket = {
            ...bucket,
            [actionCode]: (bucket[actionCode] || 0) + 1,
          };

          return {
            ...prevTransitions,
            [editorType]: {
              ...currentMap,
              [key]: updatedBucket,
            },
          };
        });
      }

      // Realizar predicción con el historial actualizado
      if (updatedEditorHistory.length >= 2) {
        const lastKey = `${
          updatedEditorHistory[updatedEditorHistory.length - 2]
        },${updatedEditorHistory[updatedEditorHistory.length - 1]}`;

        setTransitions((prevTransitions) => {
          const map = prevTransitions[editorType] || {};
          const bucket = map[lastKey] || {};

          let best = null;
          let bestCount = -1;

          // Obtener la acción con la mayor frecuencia
          for (const [act, count] of Object.entries(bucket)) {
            if (count > bestCount) {
              best = act;
              bestCount = count;
            }
          }

          setPrediction((prevPred) => {
            const updatedPrediction = {
              ...prevPred,
              [editorType]: best, // Actualizamos la predicción con la mejor acción
            };

            console.log(`🔮 Predicción para ${editorType}:`, best);
            return updatedPrediction;
          });

          return prevTransitions; // No cambia nada en este set
        });
      }

      return nextHistory;
    });
  }

  // ✅ NUEVO: Función para manejar el cambio de rango de edad
  const handleAgeRangeChange = (ageRangeId) => {
    setSelectedAgeRange(ageRangeId);
    setSpecificDifficulty(null); // Reset
    onChange(question.id, { ageRange: ageRangeId, specificDifficulty: null });
  };

  // ✅ NUEVO: Función para manejar el cambio de dificultad específica
  const handleSpecificDifficultyChange = (difficultyId) => {
    setSpecificDifficulty(difficultyId);
    onChange(question.id, { specificDifficulty: difficultyId });
  };

  // ✅ NUEVO: Función para obtener la configuración actual del rango de edad
  const getCurrentAgeRangeConfig = () => {
    return (
      difficultyOptions.find(
        (option) => option.ageRange === selectedAgeRange
      ) || {}
    );
  };

  // ✅ NUEVO: Función para obtener la configuración completa de la dificultad (rango de edad + nivel)
  const getCurrentFullDifficultyConfig = () => {
    const ageConfig = getCurrentAgeRangeConfig();
    const levelConfig = ageConfig.levels?.find(
      (level) => level.value === specificDifficulty
    );
    return {
      ...ageConfig,
      level: levelConfig || {},
    };
  };

  const addAnswer = () => {
    setAnswers((prev) => [
      ...prev,
      { id: Date.now(), image: null, preview: null, isCorrect: false },
    ]);
  };

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      const newAnswers = [...answers];
      newAnswers[index].file = file; // <-- clave para subir luego con FormData
      newAnswers[index].preview = reader.result;
      setAnswers(newAnswers);
      onChange(question.id, { answers: newAnswers });
    };
    if (file) {
      reader.readAsDataURL(file);
    }
  };

  // Función para generar el transform completo
  const generateTransform = (rotation, mirrorH, mirrorV) => {
    const transforms = [];

    if (rotation !== 0) {
      transforms.push(`rotate(${rotation}deg)`);
    }
    if (mirrorH) {
      transforms.push(`scaleX(-1)`);
    }
    if (mirrorV) {
      transforms.push(`scaleY(-1)`);
    }

    return transforms.join(" ");
  };

  const aplicarTransformacion = (
    newRotation = imageRotation,
    newMirrorH = mirrorHorizontal,
    newMirrorV = mirrorVertical
  ) => {
    if (selectedImage) {
      const currentWidth =
        selectedImage.style.width || getComputedStyle(selectedImage).width;
      const transform = generateTransform(newRotation, newMirrorH, newMirrorV);

      selectedImage.style.width = currentWidth;
      selectedImage.style.transform = transform;
      selectedImage.setAttribute(
        "style",
        `width: ${currentWidth}; transform: ${transform}`
      );

      if (quillExplanation?.root.contains(selectedImage)) {
        onChange(question.id, {
          explanation: quillExplanation.root.innerHTML,
        });
      }
      if (quillQuestion?.root.contains(selectedImage)) {
        onChange(question.id, {
          questionText: quillQuestion.root.innerHTML,
        });
      }
    }
  };

  const duplicarImagen = (imgBase, rotation, mirrorH, mirrorV) => {
    if (!imgBase) return;

    const currentWidth = imgBase.style.width || getComputedStyle(imgBase).width;
    const transform = generateTransform(rotation, mirrorH, mirrorV);
    const src = imgBase.src;

    const imgHTML = `<img src="${src}" style="width:${currentWidth}; transform:${transform}; margin-left:10px;" />`;

    // 👉 Si es de EXPLICACIÓN
    if (quillExplanation?.root.contains(imgBase)) {
      const allImages = quillExplanation.root.querySelectorAll("img");
      const lastImage = allImages[allImages.length - 1];
      if (lastImage) {
        const container = document.createElement("div");
        container.innerHTML = imgHTML;
        lastImage.insertAdjacentElement("afterend", container.firstChild);
      }
      onChange(question.id, {
        explanation: quillExplanation.root.innerHTML,
      });
    }

    // 👉 Si es de PREGUNTA
    if (quillQuestion?.root.contains(imgBase)) {
      const allImages = quillQuestion.root.querySelectorAll("img");
      const lastImage = allImages[allImages.length - 1];
      if (lastImage) {
        const container = document.createElement("div");
        container.innerHTML = imgHTML;
        lastImage.insertAdjacentElement("afterend", container.firstChild);
      }
      onChange(question.id, {
        questionText: quillQuestion.root.innerHTML,
      });
    }
  };

  const guardarTamanio = () => {
    const transform = generateTransform(
      imageRotation,
      mirrorHorizontal,
      mirrorVertical
    );

    // Explicación
    if (
      selectedImageExplanation &&
      selectedImageExplanation !== originalImageExplanation
    ) {
      selectedImageExplanation.style.width = imageSize;
      selectedImageExplanation.style.transform = transform;
      selectedImageExplanation.setAttribute(
        "style",
        `width: ${imageSize}; transform: ${transform}`
      );

      if (quillExplanation?.root.contains(selectedImageExplanation)) {
        onChange(question.id, {
          explanation: quillExplanation.root.innerHTML,
        });
      }
    }

    // Pregunta
    if (
      selectedImageQuestion &&
      selectedImageQuestion !== originalImageQuestion
    ) {
      selectedImageQuestion.style.width = imageSize;
      selectedImageQuestion.style.transform = transform;
      selectedImageQuestion.setAttribute(
        "style",
        `width: ${imageSize}; transform: ${transform}`
      );

      if (quillQuestion?.root.contains(selectedImageQuestion)) {
        onChange(question.id, {
          questionText: quillQuestion.root.innerHTML,
        });
      }
    }
  };

  const rotarIzquierda = () => {
    let newRotation = imageRotation - 90;
    if (newRotation < 0) newRotation += 360;

    if (selectedImageExplanation) {
      recordAction("CRI", "explanation");
      setImageRotation(newRotation);
      duplicarImagen(
        originalImageExplanation,
        newRotation,
        mirrorHorizontal,
        mirrorVertical
      );
    }

    if (selectedImageQuestion) {
      recordAction("CRI", "question");
      setImageRotation(newRotation);
      duplicarImagen(
        originalImageQuestion,
        newRotation,
        mirrorHorizontal,
        mirrorVertical
      );
    }
  };

  const rotarDerecha = () => {
    let newRotation = (imageRotation + 90) % 360;

    if (selectedImageExplanation) {
      recordAction("CRD", "explanation");
      setImageRotation(newRotation);
      duplicarImagen(
        originalImageExplanation,
        newRotation,
        mirrorHorizontal,
        mirrorVertical
      );
    }

    if (selectedImageQuestion) {
      recordAction("CRD", "question");
      setImageRotation(newRotation);
      duplicarImagen(
        originalImageQuestion,
        newRotation,
        mirrorHorizontal,
        mirrorVertical
      );
    }
  };

  const toggleMirrorHorizontal = () => {
    const newMirrorH = !mirrorHorizontal;
    setMirrorHorizontal(newMirrorH);

    if (selectedImageExplanation) {
      recordAction("CEAH", "explanation");
      duplicarImagen(
        originalImageExplanation,
        imageRotation,
        newMirrorH,
        mirrorVertical
      );
    }

    if (selectedImageQuestion) {
      recordAction("CEAH", "question");
      duplicarImagen(
        originalImageQuestion,
        imageRotation,
        newMirrorH,
        mirrorVertical
      );
    }
  };

  const toggleMirrorVertical = () => {
    const newMirrorV = !mirrorVertical;
    setMirrorVertical(newMirrorV);

    if (selectedImageExplanation) {
      recordAction("CEAV", "explanation");
      duplicarImagen(
        originalImageExplanation,
        imageRotation,
        mirrorHorizontal,
        newMirrorV
      );
    }

    if (selectedImageQuestion) {
      recordAction("CEAV", "question");
      duplicarImagen(
        originalImageQuestion,
        imageRotation,
        mirrorHorizontal,
        newMirrorV
      );
    }
  };

  const currentAgeConfig = getCurrentAgeRangeConfig();
  const currentFullDifficulty = getCurrentFullDifficultyConfig();

  return (
    <div
      className="interactive-question-form"
      style={{
        border: `3px solid ${currentAgeConfig.color}`,
        backgroundColor: currentAgeConfig.bgColor,
        borderRadius: "10px",
        padding: "20px",
        margin: "10px 0",
      }}
    >
      <div className="form-group">
        <label>Título:</label>
        <input
          type="text"
          className="form-control"
          placeholder="Título de la pregunta"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            onChange(question.id, { title: e.target.value });
          }}
        />
      </div>

      {/* ✅ MODIFICADO: Selector de rango de edad */}
      <div className="form-group">
        <label
          style={{ fontWeight: "bold", marginBottom: "10px", display: "block" }}
        >
          Selecciona un rango de edad:
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {rangosEdad.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleAgeRangeChange(option.value)}
              style={{
                padding: "8px 16px",
                border:
                  selectedAgeRange === option.value
                    ? `2px solid ${option.color}`
                    : "2px solid #ddd",
                backgroundColor:
                  selectedAgeRange === option.value ? option.color : "#f8f9fa",
                color: selectedAgeRange === option.value ? "#000" : "#666",
                borderRadius: "20px",
                cursor: "pointer",
                fontWeight:
                  selectedAgeRange === option.value ? "bold" : "normal",
                fontSize: "14px",
                transition: "all 0.3s ease",
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* ✅ NUEVO: Selector de dificultad específica */}
      <div className="form-group" style={{ marginTop: "20px" }}>
        <label
          style={{ fontWeight: "bold", marginBottom: "10px", display: "block" }}
        >
          Selecciona la dificultad para {currentAgeConfig.label}:
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {dificultades.map((level) => (
            <button
              key={level.value}
              type="button"
              onClick={() => handleSpecificDifficultyChange(level.value)}
              style={{
                padding: "8px 16px",
                border:
                  specificDifficulty === level.value
                    ? `2px solid ${level.color}`
                    : "2px solid #ddd",
                backgroundColor:
                  specificDifficulty === level.value ? level.color : "#f8f9fa",
                color: specificDifficulty === level.value ? "#000" : "#666",
                borderRadius: "20px",
                cursor: "pointer",
                fontWeight:
                  specificDifficulty === level.value ? "bold" : "normal",
                fontSize: "14px",
                transition: "all 0.3s ease",
              }}
            >
              {level.label}
            </button>
          ))}
        </div>
        <div
          style={{
            marginTop: "10px",
            padding: "10px",
            backgroundColor: currentFullDifficulty.level.color,
            color: "#000",
            borderRadius: "5px",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Dificultad seleccionada: {currentAgeConfig.label || "-"} -{" "}
          {currentFullDifficulty.level?.label || "-"}
        </div>
      </div>

      <div className="form-group">
        <label>Explicación del problema:</label>
        <div ref={quillExplanationRef} data-question-id={question.id} />
        <div style={{ marginTop: "10px", textAlign: "right" }}>
          <button
            onClick={() => eliminarUltimaImagen("explanation")}
            style={{
              padding: "6px 12px",
              background: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Eliminar última imagen (Explicación)
          </button>
        </div>
      </div>

      {showSizeInput && (selectedImageExplanation || selectedImageQuestion) && (
        <div
          style={{
            marginTop: "10px",
            background: "#f0f0f0",
            padding: "15px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        >
          {/* <div style={{ marginBottom: "10px" }}>
            <label style={{ fontWeight: "bold" }}>Tamaño de la imagen:</label>
            <input
              type="text"
              value={imageSize}
              onChange={(e) => setImageSize(e.target.value)}
              placeholder="Ej: 250px o 50%"
              style={{
                marginLeft: "10px",
                padding: "5px",
                width: "150px",
                borderRadius: "5px",
                border: "1px solid #aaa",
              }}
            />
            <button
              onClick={guardarTamanio}
              style={{
                marginLeft: "10px",
                padding: "6px 12px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Guardar tamaño
            </button>
          </div> */}

          <div>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>
              Rotar imagen: {imageRotation}°
            </label>
            <button
              onClick={rotarIzquierda}
              style={{
                padding: "6px 12px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginRight: "5px",
              }}
            >
              ↺ Izquierda (-90°)
            </button>
            <button
              onClick={rotarDerecha}
              style={{
                padding: "6px 12px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              ↻ Derecha (+90°)
            </button>
          </div>

          <div style={{ marginTop: "10px" }}>
            <label style={{ fontWeight: "bold", marginRight: "10px" }}>
              Efecto espejo:
            </label>
            <button
              onClick={toggleMirrorHorizontal}
              style={{
                padding: "6px 12px",
                background: mirrorHorizontal ? "#dc3545" : "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                marginRight: "5px",
              }}
            >
              ⟷ {mirrorHorizontal ? "Desactivar" : "Activar"} Horizontal
            </button>
            <button
              onClick={toggleMirrorVertical}
              style={{
                padding: "6px 12px",
                background: mirrorVertical ? "#dc3545" : "#6c757d",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              ↕ {mirrorVertical ? "Desactivar" : "Activar"} Vertical
            </button>
          </div>
        </div>
      )}

      {prediction.explanation && (
        <p>
          🧠 Siguiente acción probable en Explicación:{" "}
          <strong>{prediction.explanation}</strong>
        </p>
      )}
      {prediction.question && (
        <p>
          🧠 Siguiente acción probable en Pregunta:{" "}
          <strong>{prediction.question}</strong>
        </p>
      )}
      {duplicatedImages.length > 0 && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: "20px",
            gap: "10px",
          }}
        >
          {duplicatedImages.map((img, index) => (
            <img
              key={index}
              src={img.src}
              alt={`Duplicado ${index + 1}`}
              style={{
                width: img.width,
                transform: img.transform,
                border: "2px dashed #aaa",
                borderRadius: "8px",
              }}
            />
          ))}
        </div>
      )}

      <div className="form-group">
        <label>Pregunta:</label>
        <div ref={quillQuestionRef} data-question-id-question={question.id} />
        <div style={{ marginTop: "10px", textAlign: "right" }}>
          <button
            onClick={() => eliminarUltimaImagen("question")}
            style={{
              padding: "6px 12px",
              background: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Eliminar última imagen (Pregunta)
          </button>
        </div>
      </div>

      <div className="form-group">
        <label>Imagen base para la secuencia de respuesta:</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleAnswerImageChange}
        />
      </div>

      {selectedAnswerImage && (
        <div style={{ marginTop: "10px" }}>
          {/* Mostrar la imagen original */}
          <div style={{ marginBottom: "10px" }}>
            <img
              src={selectedAnswerImage}
              alt="Imagen de respuesta"
              style={{
                width: imageSize,
                transform: `rotate(${answerImageRotation}deg) scaleX(${
                  answerMirrorHorizontal ? -1 : 1
                }) scaleY(${answerMirrorVertical ? -1 : 1})`,
                border: "1px solid #ccc",
                borderRadius: "8px",
              }}
            />
          </div>

          {/* Mostrar las imágenes duplicadas a la derecha */}
          <div className="answer-images-container">
            {duplicatedAnswerImages.map((img, index) => (
              <img
                key={index}
                src={img.src}
                alt={`Imagen duplicada ${index + 1}`}
                style={{
                  width: img.width || "100px", // ✅ usa el tamaño guardado
                  transform: `rotate(${img.rotation}deg) scaleX(${
                    img.mirrorH ? -1 : 1
                  }) scaleY(${img.mirrorV ? -1 : 1})`,
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                }}
              />
            ))}
          </div>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button onClick={rotateAnswerImageLeft}>Rotar Izquierda</button>
            <button onClick={rotateAnswerImageRight}>Rotar Derecha</button>
            <button onClick={toggleAnswerImageMirrorHorizontal}>
              {answerMirrorHorizontal
                ? "Desactivar Espejo Horizontal"
                : "Activar Espejo Horizontal"}
            </button>
            <button onClick={toggleAnswerImageMirrorVertical}>
              {answerMirrorVertical
                ? "Desactivar Espejo Vertical"
                : "Activar Espejo Vertical"}
            </button>
            <button
              onClick={eliminarUltimaImagenDuplicada} // Llamamos a la función adaptada
              style={{
                padding: "6px 12px",
                background: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Eliminar última imagen duplicada
            </button>
          </div>
          <p>
            Predicción para Respuesta: <strong>{prediction.answer}</strong>
          </p>
        </div>
      )}
      {/* Explicación de la respuesta */}
      <div className="form-group" style={{ marginTop: "20px" }}>
        <label>Explicación de la respuesta:</label>
        <div ref={quillAnswerExplanationRef} />
      </div>
      <button
        onClick={() => {
          console.log("🧠 duplicatedAnswerImages =", duplicatedAnswerImages);
        }}
      >
        Ver imágenes duplicadas
      </button>
    </div>
  );
};

export default InteractiveQuestionForm;
