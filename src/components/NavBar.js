import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Dropdown } from 'react-bootstrap'
import { examenes, examenPorRuta } from '../data/examenes'

const ANIOS = ['1°', '2°', '3°', '4°', '5°']

// Agrupa los exámenes por año y asignatura, en el orden del catálogo.
const asignaturasDelAnio = (anio) => {
    const grupos = []
    Object.entries(examenes)
        .filter(([, examen]) => examen.anio === anio)
        .forEach(([ruta, examen]) => {
            let grupo = grupos.find(g => g.asignatura === examen.asignatura)
            if (!grupo) {
                grupo = { asignatura: examen.asignatura, examenes: [] }
                grupos.push(grupo)
            }
            grupo.examenes.push({ ruta, nombre: examen.examen })
        })
    return grupos
}

export const Navbar = () => {
    const { pathname } = useLocation()
    const anioActual = examenPorRuta(pathname)?.anio

    return (
        <header className="cabecera">
            <a className="saltar-contenido" href="#contenido">Saltar al contenido</a>
            <div className="container cabecera-fila">
                <NavLink to="/" className="marca">Simulacro de Parcial</NavLink>
                <nav aria-label="Exámenes por año">
                    <ul className="nav anios">
                        {ANIOS.map((anio, i) => {
                            const grupos = asignaturasDelAnio(anio)
                            return (
                                <li key={anio}>
                                    <Dropdown className='botonDropdown' align="end">
                                        <Dropdown.Toggle
                                            id={`dropdown-${i + 1}`}
                                            className={anio === anioActual ? 'anio-actual' : undefined}
                                        >
                                            {anio} Año
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            {grupos.length === 0 && (
                                                <Dropdown.ItemText className="menu-vacio">
                                                    Todavía no hay exámenes de este año.
                                                </Dropdown.ItemText>
                                            )}
                                            {grupos.map((grupo, j) => (
                                                <React.Fragment key={grupo.asignatura}>
                                                    {j > 0 && <Dropdown.Divider />}
                                                    <Dropdown.Header>{grupo.asignatura}</Dropdown.Header>
                                                    {grupo.examenes.map(examen => (
                                                        <Dropdown.Item key={examen.ruta} as={NavLink} to={examen.ruta}>
                                                            {examen.nombre}
                                                        </Dropdown.Item>
                                                    ))}
                                                </React.Fragment>
                                            ))}
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
            </div>
        </header>
    )
}
