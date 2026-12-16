import React from 'react';
import "../styles/styles.scss";
import { VoFConstituyentes2 } from './VoFConstituyentes2';
import { VoFHE2 } from './VoFHE2';
import { VoFMD } from './VoFMD';

export const Hormigon2PScreen = () => {
    return <div className='vistas'>
        <h2 className='titulo-vista'>Materiales Constituyentes</h2>
        <VoFConstituyentes2 />
        <h2 className='titulo-vista'>Módulo de Deformación</h2>
        <VoFMD />
        <h2 className='titulo-vista'>Hormigón Endurecido</h2>
        <VoFHE2 />
    </div>;
};