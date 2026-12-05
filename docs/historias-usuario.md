# Historias de usuario

## 3. Reservar

Fuente: [Arquitectura base, sección 3. Reservar](arquitectura-base-reserva-transporte.md#3-reservar).

Como turista, quiero elegir la fecha, el horario y la cantidad de pasajeros de la ruta turística que seleccioné y ver el precio total, para coordinar la salida de mi grupo y conocer el costo antes de ingresar mis datos de contacto.

### Ambigüedades y decisiones pendientes

- **Fecha y hora.** Falta definir la zona horaria que determina «hoy», si el día 90 se incluye y si una salida se deshabilita justo a su hora de partida.
- **Estado inicial y cambios de selección.** Falta definir qué fecha se muestra al entrar, si hay un horario preseleccionado y qué pasa con el horario y la cantidad de pasajeros al cambiar de fecha o de salida.
- **Disponibilidad.** El mock sugerido tiene una capacidad común para todos los horarios de la ruta. Falta definir si hay días sin servicio o si el mock debe contemplar capacidades distintas y salidas sin cupos.
- **Total y conservación de datos.** Falta definir cuándo aparece el total por primera vez. La arquitectura exige conservar las selecciones al volver desde Datos de contacto, pero deja abierto qué pasa al salir por las pestañas Inicio o Reservas.

### Criterios de aceptación propuestos

Para esta propuesta, se usa la fecha y hora local del dispositivo, se incluye el día 90 y se aplican los horarios del mock a todas las fechas admitidas. La fecha y el horario parten sin selección. Los criterios detallan cómo se invalidan las selecciones y cuándo aparece el total.

1. **Fecha.** Al abrir Reservar desde el detalle de una ruta, se muestra un calendario nativo del navegador inicialmente vacío. Si hoy es D, se pueden seleccionar D y D+90, y se rechazan D−1 y D+91, incluso al escribir la fecha manualmente.
2. **Horarios.** Al elegir una fecha válida, aparecen como chips los horarios del mock de la ruta seleccionada. Con el reloj a las 13:00 y salidas a las 10:00, 13:00 y 16:00, para hoy solo se puede elegir 16:00. Para mañana se pueden elegir las tres si tienen cupos. Si un cambio de fecha invalida el horario seleccionado, se borra esa selección y se deshabilita «Continuar». Las salidas con cero cupos también aparecen deshabilitadas.
3. **Pasajeros y cupos.** El selector empieza en 1 y solo admite enteros entre 1 y los cupos del horario elegido, ambos inclusive. Con 20 cupos se puede elegir 20 y se rechazan 0, 21 y cantidades fraccionarias. Si otro horario admite menos pasajeros que la cantidad elegida, esta se ajusta al nuevo máximo. Después de confirmar una reserva para 2 pasajeros en una salida con 20 cupos, al iniciar otra reserva para esa misma salida el máximo sigue siendo 20.
4. **Precio total.** El total aparece al elegir un horario válido y se actualiza inmediatamente al cambiar la cantidad de pasajeros. Con un precio de $25.000 por persona, seleccionar 1 pasajero muestra $25.000 y seleccionar 3 muestra $75.000. El importe se presenta en CLP, con separador de miles, sin decimales y sin desglose.
5. **Continuar.** El botón «Continuar» ocupa todo el ancho de su contenedor y permanece deshabilitado hasta que la fecha, el horario y la cantidad de pasajeros sean válidos. Al pulsarlo con una selección válida, se abre Datos de contacto con las selecciones de la reserva conservadas.
6. **Volver desde Datos de contacto.** Si el turista avanza con una fecha válida, el horario de las 16:00 y 3 pasajeros, al volver a Reservar encuentra la misma fecha, el chip de las 16:00 seleccionado, 3 pasajeros y el total correspondiente. Con las selecciones aún válidas, «Continuar» sigue habilitado.
