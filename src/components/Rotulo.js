import React from 'react';
import { useLocation } from 'react-router-dom';
import { examenPorRuta } from '../data/examenes';

// Rótulo de la lámina: identifica asignatura, examen y año de la ruta actual.
export const Rotulo = () => {
    const { pathname } = useLocation();
    const examen = examenPorRuta(pathname);
    if (!examen) return null;

    return (
        <section className="rotulo" aria-label="Examen actual">
            <h1 className="rotulo-asignatura">{examen.asignatura}</h1>
            <dl className="rotulo-campos">
                <div className="rotulo-campo">
                    <dt>Examen</dt>
                    <dd>{examen.examen}</dd>
                </div>
                <div className="rotulo-campo">
                    <dt>Año</dt>
                    <dd>{examen.anio}</dd>
                </div>
            </dl>
        </section>
    );
};
