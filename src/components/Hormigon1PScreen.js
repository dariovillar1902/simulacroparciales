import React from 'react';
import "../styles/styles.scss";
import { EjercicioHF } from './EjercicioHF';
import { VoFConstituyentes } from './VoFConstituyentes';
import { VoFHE } from './VoFHE';
import { VoFHF } from './VoFHF';

export const Hormigon1PScreen = () => {
    return <div className='vistas'>
        <h2 className='titulo-vista'>Hormigón Fresco - Ejercicio</h2>
        <EjercicioHF />
        <h2 className='titulo-vista'>Hormigón Fresco</h2>
        <VoFHF />
        <h2 className='titulo-vista'>Hormigón Endurecido</h2>
        <VoFHE />
        <h2 className='titulo-vista'>Materiales Constituyentes</h2>
        <VoFConstituyentes />
    </div>;
};