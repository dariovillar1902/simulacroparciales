import React, { useCallback, useEffect, useRef, useState } from 'react';
import "../styles/styles.scss";
import bancoPreguntasFinalAE2 from '../data/bancoPreguntasFinalAE2.json';
import { Button, Card, Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faStop, faStepBackward, faStepForward, faVolumeUp, faRotateLeft, faCheck } from '@fortawesome/free-solid-svg-icons';

export const AE2FinalScreen = () => {
    const cantidadPreguntas = useRef(0);
    const [preguntaSeleccionada, setPreguntaSeleccionada] = useState({});
    const [mostrarRespuesta, setMostrarRespuesta] = useState(false);

    const [speechState, setSpeechState] = useState({
        isPlaying: false,
        currentIndex: 0,
        rate: 1.0,
        isPaused: false
    });

    const utteranceRef = useRef(null);

    const [progress, setProgress] = useState(0);

    const updateProgress = useCallback(() => {
        const total = bancoPreguntasFinalAE2.length;
        const active = bancoPreguntasFinalAE2.filter(p => p.activa === 0).length;
        const mastered = total - active;
        setProgress((mastered / total) * 100);
    }, []);

    const seleccionPregunta = useCallback(
        (id) => {
            let filtroActivas = bancoPreguntasFinalAE2.filter(pregunta => pregunta.activa === 0);

            if (filtroActivas.length === 0) {
                // Reset if complete (optional: show completion modal)
                bancoPreguntasFinalAE2.forEach(p => p.activa = 0);
                filtroActivas = bancoPreguntasFinalAE2;
            }

            let nuevaPregunta;
            if (id !== undefined) {
                nuevaPregunta = bancoPreguntasFinalAE2.find(p => p.id === id);
            } else {
                let indicePregunta = Math.floor(Math.random() * filtroActivas.length);
                nuevaPregunta = filtroActivas[indicePregunta];
            }

            if (nuevaPregunta) {
                // DO NOT automatically set activa=1. Wait for user feedback.
                setPreguntaSeleccionada(nuevaPregunta);
                setMostrarRespuesta(false);
                cantidadPreguntas.current++;
                updateProgress();
            }
        },
        [updateProgress],
    );

    // Initial load
    useEffect(() => {
        updateProgress();
        seleccionPregunta();
    }, [seleccionPregunta, updateProgress]);

    const handleDifficulty = (difficulty) => {
        const currentId = preguntaSeleccionada.id;
        const pregunta = bancoPreguntasFinalAE2.find(p => p.id === currentId);

        if (pregunta) {
            if (difficulty === 'easy') {
                pregunta.activa = 1; // Mark as mastered
            } else {
                pregunta.activa = 0; // Keep in pool
            }
        }
        seleccionPregunta();
    };

    const stopSpeech = () => {
        if (utteranceRef.current) {
            utteranceRef.current.onend = null;
        }
        window.speechSynthesis.cancel();
        setSpeechState(prev => ({ ...prev, isPlaying: false, isPaused: false }));
    };

    const playQuestion = useCallback((index, rate) => {
        if (utteranceRef.current) {
            utteranceRef.current.onend = null;
        }
        window.speechSynthesis.cancel();

        if (index < 0 || index >= bancoPreguntasFinalAE2.length) {
            setSpeechState(prev => ({ ...prev, isPlaying: false }));
            return;
        }

        const item = bancoPreguntasFinalAE2[index];
        const textToRead = `Pregunta número ${item.id + 1}. ${item.pregunta}. Respuesta: ${item.respuesta}`;

        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.lang = 'es-ES';
        utterance.rate = rate;

        utterance.onend = () => {
            setSpeechState(prev => {
                if (prev.isPlaying) {
                    const nextIndex = prev.currentIndex + 1;
                    if (nextIndex < bancoPreguntasFinalAE2.length) {
                        return { ...prev, currentIndex: nextIndex };
                    } else {
                        return { ...prev, isPlaying: false };
                    }
                }
                return prev;
            });
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
    }, []);

    // Effect to handle playback when index, rate or playing state changes (but NOT pause state)
    useEffect(() => {
        if (speechState.isPlaying) {
            playQuestion(speechState.currentIndex, speechState.rate);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [speechState.currentIndex, speechState.isPlaying, speechState.rate, playQuestion]);

    const handlePlayPause = () => {
        if (speechState.isPlaying) {
            if (speechState.isPaused) {
                window.speechSynthesis.resume();
                setSpeechState(prev => ({ ...prev, isPaused: false }));
            } else {
                window.speechSynthesis.pause();
                setSpeechState(prev => ({ ...prev, isPaused: true }));
            }
        } else {
            setSpeechState(prev => ({ ...prev, isPlaying: true, isPaused: false }));
        }
    };

    const handleStop = () => {
        stopSpeech();
        setSpeechState(prev => ({ ...prev, currentIndex: 0 }));
    };

    const handleNext = () => {
        setSpeechState(prev => ({
            ...prev,
            currentIndex: Math.min(prev.currentIndex + 1, bancoPreguntasFinalAE2.length - 1),
            isPlaying: true, // Force play on skip
            isPaused: false
        }));
    };

    const handlePrev = () => {
        setSpeechState(prev => ({
            ...prev,
            currentIndex: Math.max(prev.currentIndex - 1, 0),
            isPlaying: true, // Force play on skip
            isPaused: false
        }));
    };

    const handleSpeedChange = (e) => {
        setSpeechState(prev => ({ ...prev, rate: parseFloat(e.target.value) }));
    };


    return (
        <Container fluid className="p-4 player-screen">
            <Row className="justify-content-center">
                <Col md={10} lg={8}>
                    <Card className="player-card">
                        {/* Audio Player Section */}
                        <div className="audio-player-container">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h2 className="player-titulo m-0">
                                    <FontAwesomeIcon icon={faVolumeUp} className="me-2" aria-hidden="true" />
                                    Repaso de Audio
                                </h2>
                                <div className="d-flex align-items-center">
                                    <label htmlFor="speed-control" className="me-2 speed-label">Velocidad</label>
                                    <select
                                        id="speed-control" className="speed-control"
                                        value={speechState.rate}
                                        onChange={handleSpeedChange}
                                    >
                                        <option value="0.75">0.75x</option>
                                        <option value="1">1x</option>
                                        <option value="1.25">1.25x</option>
                                        <option value="1.5">1.5x</option>
                                        <option value="2">2x</option>
                                    </select>
                                </div>
                            </div>

                            <div className="text-center mb-2">
                                <span className="player-count">
                                    Pregunta {speechState.currentIndex + 1} / {bancoPreguntasFinalAE2.length}
                                </span>
                            </div>

                            <div className="player-controls">
                                <button className="control-btn" onClick={handlePrev} disabled={speechState.currentIndex === 0} title="Anterior" aria-label="Anterior">
                                    <FontAwesomeIcon icon={faStepBackward} />
                                </button>
                                <button className="control-btn play-pause-btn" onClick={handlePlayPause} title={speechState.isPlaying && !speechState.isPaused ? "Pausar" : "Reproducir"} aria-label={speechState.isPlaying && !speechState.isPaused ? "Pausar" : "Reproducir"}>
                                    <FontAwesomeIcon icon={speechState.isPlaying && !speechState.isPaused ? faPause : faPlay} />
                                </button>
                                <button className="control-btn" onClick={handleStop} title="Detener" aria-label="Detener">
                                    <FontAwesomeIcon icon={faStop} />
                                </button>
                                <button className="control-btn" onClick={handleNext} disabled={speechState.currentIndex === bancoPreguntasFinalAE2.length - 1} title="Siguiente" aria-label="Siguiente">
                                    <FontAwesomeIcon icon={faStepForward} />
                                </button>
                            </div>
                        </div>

                        {/* Question Content Section */}
                        <div className="question-card-body">
                            {/* Progress Bar */}
                            <div className="d-flex justify-content-between align-items-end mb-2">
                                <p className="progress-label m-0">
                                    Pregunta de Examen
                                </p>
                                <small className="text-muted font-weight-bold">Progreso: {Math.round(progress)}%</small>
                            </div>
                            <div className="progress-container mb-4">
                                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                            </div>

                            <div className="question-text">
                                {preguntaSeleccionada && preguntaSeleccionada.pregunta}
                            </div>

                            <div className="d-flex justify-content-center gap-3 mt-4 mb-3 flex-wrap">
                                {!mostrarRespuesta ? (
                                    <>
                                        <Button
                                            variant="primary"
                                            onClick={() => setMostrarRespuesta(true)}
                                            className="action-btn px-5"
                                        >
                                            Mostrar Respuesta
                                        </Button>
                                        {/* Optional Skip Button for passive review */}
                                        <Button
                                            variant="outline-secondary"
                                            onClick={() => handleDifficulty('hard')}
                                            className="action-btn"
                                            title="Pasar sin marcar como aprendida"
                                        >
                                            Saltar
                                        </Button>
                                    </>
                                ) : (
                                    <>
                                        {/* Educational Enhancement: Self-Correction Buttons */}
                                        <Button
                                            className="confidence-btn btn-feedback-hard"
                                            onClick={() => handleDifficulty('hard')}
                                        >
                                            <FontAwesomeIcon icon={faRotateLeft} className="me-2" aria-hidden="true" />
                                            Repasar
                                        </Button>
                                        <Button
                                            className="confidence-btn btn-feedback-easy"
                                            onClick={() => handleDifficulty('easy')}
                                        >
                                            <FontAwesomeIcon icon={faCheck} className="me-2" aria-hidden="true" />
                                            Dominada
                                        </Button>
                                    </>
                                )}
                            </div>

                            {mostrarRespuesta && (
                                <div className="answer-text">
                                    <strong>Respuesta: </strong>
                                    {preguntaSeleccionada && preguntaSeleccionada.respuesta}
                                </div>
                            )}
                        </div>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};
