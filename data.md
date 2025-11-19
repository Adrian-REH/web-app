Project Brief 
Project Brief
1. Resumen 
Proyecto Medieval de rol y estrategia con vista isométrica, ambientado en un mundo medieval abierto.
Comienza como una campaña offline para un solo jugador, pero evolucionará hacia un multijugador online con temporadas, nuevos mapa, bosses y mecanicas
Propuesta diferencial Ante
 el Jugador: El juego cuenta con una Mecánica de cambio de clase en tiempo de juego, haciendo una curva baja de entrada pero compleja al final, ya que el Jugador puede Modifiar sus habilidades cambiando de estrategias en cada modificación, 
 Empresas y Universidades: mecánicas que inducen conocimiento técnico y recopilan métricas de aprendizaje, crea una experiencia de juego que, sirve para detectar talento técnico y prueba de selección, evaluando mas de un razonamiento técnico, 


2. Visión y Misión
Visión: En 3–5 años, ser un MMORPG de referencia que combine entretenimiento, con temporadas que incentiven nuevas estrategias y basadas en habilidades técnicas, y que sea una plataforma reconocida para identificar futuros candidatos en entornos tecnológicos utilizando métricas en base a las mecánicas de juego.


Misión: Desarrollar una experiencia de juego inmersiva y accesible, donde cualquier jugador mayor de 12 años disfrute de una aventura medieval estratégica y divertida.



3. Producto / Estado Actual
MVP: Primer mapa tutorial jugable en Unity, donde el jugador se adapta a las mecánicas básicas, que esta basado en el uso de Git.


El árbol de habilidades está diseñado, aunque aún no se utiliza en su totalidad.



Próximos hitos:
 evento de prueba con público para recopilar feedback, testear si la idea de adaptar al jugar a mecanicas de juego basadas en Git facilita el uso de Git
Afirmar que nuestra herramienta Induce el conocimiento técnico en el uso de State UML, usando una estructura distinta para el evento. Este evento nos servirá para entrar a incubadoras, ya que afianzará el proyecto.
Hacer que el proyecto sea un Beta Test  recopile datos sea online, afinando el Core Loop y recopilando datos de aprendizaje para presentar al proyecto a inversores
Venta corporativa, hacer presentables y vender Licencias y Mapas espcificos para cada técnica en IT sirviendo para capacitar o Reclutar IT.



4. Público Objetivo
Jugadores : +12 años, con/sin experiencia en RPG
Empresas: Medianas y Grandes empresas de IT que quieran formar a su equipo IT o Reclutar 


Plataformas: PC, dispositivos móviles, Xbox y futura generación PlayStation (PS6).


Jugadores:


Fans de RPG/MMO isométricos (estilo Diablo 4).


Personas sin experiencia previa en RPG, gracias a una curva de aprendizaje baja.


5. Oportunidad de Mercado
Creciente demanda de juegos que combinen entretenimiento y formación.


Auge de los RPG/MMO con economías de temporadas y contenido en vivo.


Interés de empresas en herramientas innovadoras para detectar talento técnico mediante entornos lúdicos.



6. Objetivos
Corto plazo (0-12 meses)
Completar el árbol de habilidades
Testear
Core Loop.
Lanzar campaña offline completa.
Recibir feedback de los primeros jugadores.


Medio plazo (1-2 años)
Integrar multijugador online.
Recopilar las métricas de jugadores al usar distintas mecanicas de juego comparandolo con lo que se aplica en el mercado, validando nuestro método de evaluación y aprendizaje.
Crear las primeras “seasons” con jefes y retos estratégicos.


Largo plazo (3-5 años)
Convertirse en un MMORPG consolidado con asociaciones corporativas para reclutamiento técnico y aprendizaje.


Expansiones regulares y ecosistema de eSports educativo.



7. Roadmap
Beta cerrada del modo campaña – próximos meses.


Prueba de multijugador – Año 1.


Lanzamiento oficial con Season 1 – Año 2.


Alianzas corporativas y expansión internacional – Año 3 en adelante.



8. Equipo y Necesidades
Desarrollador principal: Adrian Herrera


Próximos perfiles:
Especialista en Core Loop, 
marketing
community manager
socios estratégicos para alianzas corporativas.



9. Modelo de Negocio (esbozo)
Juego base gratuito con compras in-game (cosméticos, expansiones).


Eventos y pases de temporada.


Licencias B2B para empresas que quieran usar la plataforma como herramienta de selección y capacitación.



10. Próximos Pasos
Organizar el evento de prueba del MVP.


Reclutar cofundadores y colaboradores clave.


Preparar un pitch deck para potenciales socios e inversores.













🏳️ Sistema de “Propietario de Zona”
Estados de Zona
Cada zona mantiene:
Contested: jugadores/clanes luchan por el control.
Owned: tiene un propietario oficial (jugador o clan).
Neutral: nadie la controla aún.



Mecánica de Captura
Eventos dinámicos: al limpiar monstruos o cumplir misiones, los jugadores ganan “control points”.
Al llegar al 100 % → push al servidor → status = Owned, ownerPlayerId = X.
Si varios grupos compiten, el backend puede manejarlo como un merge conflict:
Último commit válido gana.
O usa reglas (mayor DPS, más jugadores, etc.).



Bandera y Personalización
Cuando una zona pasa a Owned:
Se muestra una bandera física en el mapa con el emblema del jugador o clan.
En el minimapa/global map se pinta el territorio con su color.
Técnicamente puedes instanciar un prefab de bandera y aplicar un Material con la textura del emblema que el clan haya subido.

Privilegios del Propietario
Ideas de ventajas para que valga la pena conquistar:
Economía: descuentos en tiendas dentro de la zona o impuesto sobre ventas de otros jugadores.
Spawns: acceso a cofres especiales o recursos exclusivos.
Fast travel: teleport gratuito a la capital de la zona.
Gestión: decidir si otros clanes pueden recolectar recursos (permiso de “read-only” vs “write” al estilo Git).



Backend y Sincronización
Repositorio por zona sigue siendo válido:


GET /zone/{name} para que todos los jugadores hagan pull del estado.
POST /zone/{name}/capture para push de progreso.


El servidor valida:
Puntos de control.
Propiedad.
Resets (eventos de temporada).



Eventos Estacionales
Cada X días, zonas Owned pueden volver a “Contested” para que haya rotación:


branch nuevo en la metáfora Git.


Mantienes el histórico de quién fue dueño (commits antiguos).



Experiencia de Usuario
HUD: barra de captura con los colores de cada clan.
Mapa Global: capas filtrables:
“Mi Clan”
“En disputa”
“Propiedades de otros”.



Resumen
Zona = repositorio independiente.
Owner = jugador o clan que hizo el push final.
Bandera y privilegios = recompensas visuales y mecánicas.
Eventos cíclicos = reinicios de temporada para mantener la competencia.


Esto mantiene la metáfora Git viva (push/pull, merge, branches) mientras ofreces un gameplay de conquista territorial.



Core Loop
Concepto General
El juego es un ARPG en el que el arma define la clase. Cualquier arco pertenece a la clase Arquero y cualquier espada a la clase Guerrero, sin importar su rareza. Todas las armas de una clase comparten un árbol de habilidades único, con la posibilidad de que, en el futuro, armas más poderosas desbloqueen ramas especiales al derrotar jefes.
Mecánica de Réplicas y Cambio de Clase
El jugador puede crear réplicas de su personaje y alternar entre ellas en tiempo real usando TAB, con un cooldown breve que añade estrategia y tensión.
Cada réplica hereda el equipo completo en el momento de su creación.


Solo la réplica activa gana experiencia; las inactivas no progresan.


Para unificar progreso y recursos, el jugador debe fusionar (“mergear”) las réplicas, combinando experiencia y equipamiento.


Core Loop
Acción inmediata: explorar aldeas, combatir monstruos y jefes, conseguir botín y alternar entre réplicas según la situación.


Recompensa: obtención de armas, materiales, experiencia para el personaje activo y nuevas combinaciones de habilidades en la Station.


Progreso de medio plazo: desbloqueo de aldeas y avance en los árboles de habilidades de cada clase.


Meta-loop: experimentación con distintas clases, planificación de la fusión de réplicas y creación de habilidades únicas mediante combinaciones.


Propuesta de Valor
Este diseño combina combate dinámico, decisiones estratégicas y progresión a largo plazo. La posibilidad de duplicar y fusionar personajes, junto con el cambio de clase en tiempo real, ofrece una experiencia de juego profunda y altamente rejugable.




