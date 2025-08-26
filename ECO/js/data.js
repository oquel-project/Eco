// data.js - Datos simulados para demo
const fakeUsers = [
  { alias: "Ana", email: "ana@example.com", phone: "+123456789", pass: "1234" },
  { alias: "Luis", email: "luis@example.com", phone: "+987654321", pass: "1234" },
  { alias: "Maria", email: "maria@example.com", phone: "+112233445", pass: "1234" },
  { alias: "Juan", email: "juan@example.com", phone: "+556677889", pass: "1234" },
  { alias: "Elena", email: "elena@example.com", phone: "+998877665", pass: "1234" },
  { alias: "Pedro", email: "pedro@example.com", phone: "+443322110", pass: "1234" },
  { alias: "Sofia", email: "sofia@example.com", phone: "+554433221", pass: "1234" },
  { alias: "Carlos", email: "carlos@example.com", phone: "+667788990", pass: "1234" },
  { alias: "Laura", email: "laura@example.com", phone: "+112233445", pass: "1234" },
  { alias: "Miguel", email: "miguel@example.com", phone: "+998877665", pass: "1234" }
];

const fakePosts = [
  { user: "Ana", message: "Hoy me siento motivada para empezar un nuevo hábito. ¿Alguien se une?", date: "2025-08-18", comments: ["¡Yo me uno! - Luis (2025-08-18 12:00:00)", "Genial idea. - Maria (2025-08-18 13:00:00)"] },
  { user: "Luis", message: "Comparto una reflexión: la gratitud cambia todo. ¿Qué agradecen hoy?", date: "2025-08-19", comments: ["Mi familia. - Juan (2025-08-19 14:00:00)"] },
  { user: "Maria", message: "Necesito consejos para manejar el estrés laboral. ¡Ayuda!", date: "2025-08-20", comments: ["Respira profundo y prioriza. - Elena (2025-08-20 15:00:00)"] },
  { user: "Juan", message: "¡Logré mi meta semanal! Compartan sus logros.", date: "2025-08-21", comments: [] },
  { user: "Elena", message: "Recordatorio: cuida tu salud mental cada día.", date: "2025-08-22", comments: ["Gracias por el recordatorio. - Pedro (2025-08-22 16:00:00)"] },
  { user: "Sofia", message: "Compartiendo mi experiencia con la meditación.", date: "2025-08-23", comments: [] },
  { user: "Carlos", message: "¿Recomendaciones para libros de autoayuda?", date: "2025-08-24", comments: ["El poder del ahora. - Laura (2025-08-24 17:00:00)"] },
  { user: "Laura", message: "Hoy practiqué gratitud y me siento mejor.", date: "2025-08-25", comments: [] },
  { user: "Miguel", message: "Buscando tips para dormir mejor.", date: "2025-08-26", comments: ["Evita pantallas antes de dormir. - Sofia (2025-08-26 18:00:00)"] },
  { user: "Ana", message: "Otra entrada motivacional para el foro.", date: "2025-08-27", comments: [] },
  { user: "Luis", message: "Reflexionando sobre el equilibrio trabajo-vida.", date: "2025-08-28", comments: [] },
  { user: "Maria", message: "Compartiendo una receta saludable para el estrés.", date: "2025-08-29", comments: [] },
  { user: "Juan", message: "¡Nuevo logro: ejercicio diario!", date: "2025-08-30", comments: [] },
  { user: "Elena", message: "Importancia de los amigos en la salud mental.", date: "2025-08-31", comments: [] },
  { user: "Pedro", message: "Mi viaje hacia la positividad.", date: "2025-09-01", comments: [] },
  { user: "Sofia", message: "Consejos para manejar ansiedad.", date: "2025-09-02", comments: [] },
  { user: "Carlos", message: "Libros que cambiaron mi perspectiva.", date: "2025-09-03", comments: [] },
  { user: "Laura", message: "Practicando mindfulness.", date: "2025-09-04", comments: [] },
  { user: "Miguel", message: "Mejorando el sueño paso a paso.", date: "2025-09-05", comments: [] },
  { user: "Ana", message: "Finalizando el mes con gratitud.", date: "2025-09-06", comments: [] }
];

const fakeEntries = [
  { text: "Hoy fue un día productivo, me siento bien.", shared: false, date: "2025-08-17" },
  { text: "Reflexionando sobre mis metas a largo plazo.", shared: true, date: "2025-08-18" },
  { text: "Aprendí algo nuevo hoy.", shared: false, date: "2025-08-19" },
  { text: "Manejando estrés con ejercicio.", shared: true, date: "2025-08-20" },
  { text: "Gratitud por mi familia.", shared: false, date: "2025-08-21" },
  { text: "Nueva meta alcanzada.", shared: true, date: "2025-08-22" }
];

const fakeHelp = [
  { name: "Línea de Apoyo General (USA)", phone: "988", desc: "Apoyo 24/7 para cualquier consulta, disponible en español." },
  { name: "Apoyo para Padres", phone: "1-800-944-4773", desc: "Ayuda para temas familiares, texto: 971-203-7773." },
  { name: "Línea de Ayuda Infantil", phone: "1-800-422-4453", desc: "Apoyo general, se habla español." },
  { name: "Apoyo en Nueva York", phone: "988", desc: "Línea local con chat y texto en español." },
  { name: "Recursos para Comunidades Hispanas", url: "https://www.hispanichealth.org", desc: "Información y apoyo general." }
];