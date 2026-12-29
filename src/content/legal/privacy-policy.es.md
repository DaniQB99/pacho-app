# Política de privacidad

Última actualización: 27/12/2026

Pacho es una aplicación para llevar tus finanzas personales y compartir gastos con tu pareja o con un grupo. Aquí te explicamos qué datos usa, para qué y qué puedes hacer con ellos.

Lo esencial:
- No vendemos tus datos ni los usamos para publicidad.
- Nunca te pedimos el IBAN, el número completo de tu tarjeta ni acceso a tu banco. Como mucho, y solo si quieres, los últimos 4 dígitos de una tarjeta o de una cuenta.
- Si activas el registro automático en iPhone, guardamos unos días el texto de los avisos de pago que envía tu atajo (apartado 3).
- Si lo activas en Android, el texto de los avisos se lee y se procesa en tu móvil y no se envía a ningún servidor (apartado 3).
- Puedes descargar tus datos y eliminar tu cuenta desde Ajustes.

## 1. Quién es el responsable
Daniel Quirós Barroso, persona física.
Correo: [pacho.app.oficial@gmail.com](mailto:pacho.app.oficial@gmail.com)

## 2. Qué datos tratamos
Datos de tu cuenta:
- Correo electrónico y nombre visible.
- Foto de perfil, si subes una. Se guarda con un enlace público: cualquiera que tenga ese enlace puede verla.
- Contraseña. Se guarda protegida y no podemos leerla.
- Si entras con Google o GitHub, los datos básicos de perfil que ese servicio nos envía.

Datos financieros que introduces:
- Cuentas, saldos, movimientos, categorías, metas y gastos recurrentes.
- Las notas y descripciones que escribes. Te pedimos que no incluyas en ellas datos delicados, como información de salud.
- El diseño de tus tarjetas, si lo personalizas, y sus últimos 4 dígitos, si decides añadirlos. Nunca te pedimos el número completo, la fecha de caducidad ni el código de seguridad (CVV).
- Los movimientos que Pacho registra solo a partir de un aviso de pago, con su origen, si necesitan tu revisión y por qué (apartado 3).
- Si usas el registro automático en iPhone, el texto de los avisos de pago que envía tu atajo y la clave del atajo, esta última solo como huella (apartado 3).

Datos compartidos:
- Los datos de la vinculación con tu pareja y las invitaciones.
- Los grupos a pachas, con sus miembros, gastos y liquidaciones.

Otros datos:
- Preferencias y uso de la app: moneda, tema, idioma, racha de actividad y guías ya vistas.
- Si activas algún aviso en el móvil (el semanal, el de gastos a pachas o el de pagos con el móvil): la dirección que tu navegador crea para recibir avisos en ese dispositivo, con sus claves de cifrado, tu zona horaria, qué avisos quieres y sus frases en tu idioma.
- Tus decisiones legales: qué aceptaste, en qué versión y cuándo, que confirmaste ser mayor de 18 años y cómo lo aceptaste (con la casilla del registro o con el aviso al continuar con Google o GitHub, en la web o en la app móvil). Sirve para poder demostrar tu consentimiento (art. 7.1 RGPD). Este registro no guarda tu IP.
- Registro de seguridad: cambios en tus saldos y movimientos, con su fecha, sus valores y la IP desde la que se hicieron.
- Intentos de usar códigos de invitación, para evitar abusos.
- Datos técnicos de conexión, como la IP y el navegador, que Vercel y Supabase registran al prestar el servicio.
- Los correos que nos envíes.

Datos de otras personas:
- Al crear un grupo a pachas puedes añadir a alguien por su nombre aunque no use Pacho. Añade solo a personas que estén de acuerdo.
- Si usas el registro automático, el aviso de un Bizum o de una transferencia puede incluir el nombre de la otra persona. Ese nombre se guarda en la descripción del movimiento (apartado 3).

## 3. Diseño de tarjetas y captura automática de movimientos
Las dos funciones son opcionales y lo que se explica aquí solo se aplica si las activas.

Diseño de tarjetas, últimos 4 dígitos y vínculos con tus cuentas:
- Qué guardamos: el aspecto que eliges para cada tarjeta y, si los añades, sus últimos 4 dígitos. Para el registro automático guardamos además un vínculo entre la tarjeta y tu cuenta de Pacho: el nombre de la tarjeta en Wallet, los últimos 4 dígitos de la tarjeta y los últimos 4 dígitos del número de cuenta (IBAN).
- Cómo se crea el vínculo: Pacho lo aprende la primera vez que llega un pago de una tarjeta o cuenta que no conoce y tú eliges a qué cuenta pertenece. También puedes editarlo a mano en la cuenta.
- Para qué: para que la tarjeta se parezca a la tuya en el carrusel y para saber a qué cuenta corresponde cada pago.
- Dónde: junto a la cuenta, en tu cuenta de Pacho en Supabase.
- Cómo borrarlo: quita el diseño, los dígitos o el vínculo cuando quieras, al editar la cuenta o desde «Enlazadas».
- Mostrar los 4 dígitos en la tarjeta del inicio es un interruptor que solo se guarda en tu dispositivo.

Registro automático de movimientos. Sirve para que un pago con el móvil, un Bizum o una transferencia se apunte en Pacho sin que tengas que escribirlo:
- En iPhone, con la app Atajos. Una automatización que configuras tú envía a Pacho el aviso de un pago de Wallet o de tu banco. Pacho no lee tu Wallet ni tus notificaciones: solo recibe lo que el atajo le envía.
- En Android, con un permiso que das tú. La app lee solo los avisos de Google Wallet y de las apps de banco de una lista cerrada (más abajo). Sin ese permiso, Pacho no lee nada.

Qué sale de tu iPhone y qué guardamos en el servidor:
- El atajo envía el aviso tal como llega: el nombre que le pones a la tarjeta, el título y el texto del aviso (hasta 200 y 2.000 caracteres), la fecha y un código para no repetir avisos.
- Ese texto lo escribe tu banco y puede incluir el comercio, el importe, los últimos dígitos de la tarjeta o de la cuenta y, en un Bizum o una transferencia, el nombre de la otra persona y el concepto que haya escrito.
- El servidor lo guarda en una bandeja a tu nombre, sin interpretarlo. Tu app lo lee y lo procesa la próxima vez que la abres.
- Para identificar tu atajo usa una clave personal que creas en Ajustes. Solo guardamos una huella (hash) de la clave, no la clave, que se muestra una única vez. También guardamos el nombre que le das y la fecha de su último uso. Puedes revocarla cuando quieras.

Cómo funciona en Android:
- El permiso es el «acceso a notificaciones» de Android. Lo concedes tú en los ajustes del móvil cuando pulsas «Activar» y puedes retirarlo cuando quieras en Ajustes de Android; al retirarlo, Pacho deja de leer. Pacho solo guarda avisos mientras tienes la sesión iniciada: entre sesiones no se captura nada.
- Pacho lee solo los avisos de estas apps: Google Wallet (`com.google.android.apps.walletnfcrel`), Santander (`es.bancosantander.apps`), BBVA (`com.bbva.bbvacontigo`), CaixaBank (`es.lacaixa.mobile.android.newwapicon`), Banco Sabadell (`net.inverline.bancosabadell.officelocator.android`), ING (`www.ingdirect.nativeframe`), Openbank (`es.openbank.mobile`), Bankinter (`com.bankinter.launcher`), Revolut (`com.revolut.revolut`) y N26 (`de.number26.android`). Los avisos de cualquier otra app, mensajes y correos incluidos, se ignoran. Los Bizum y las transferencias se leen a través de la app de tu banco.
- El texto del aviso se procesa en tu móvil y no se envía a ningún servidor ni a ningún tercero. Sí se sube, como en cualquier otro movimiento, lo que resulta de él: importe, comercio, fecha y cuenta.
- Hasta que la app lo registra, el aviso espera en una cola local del móvil, aunque la app esté cerrada. Está en el almacenamiento privado de Pacho, al que no acceden otras apps, y se excluye de las copias de seguridad. Solo se guardan los avisos de la lista cerrada que traen un importe con divisa; el resto se descarta al leerlo y no se guarda. De cada aviso se guarda su título y su texto, la app de origen, la hora y un identificador; la cola tiene un tope de 200 avisos (al superarlo se descartan los más antiguos) y lo que lleve más de 7 días se descarta.
- La app lee la cola al abrirse, al volver a primer plano y con cada aviso nuevo, y borra de ella cada aviso solo cuando ya está registrado, repetido o descartado. Si no consigue registrarlo, el aviso se queda en la cola y se reintenta la próxima vez.
- La cola es del móvil, no de una cuenta, así que se vacía al cerrar sesión, al eliminar tu cuenta y al cambiar de usuario, y también cuando la app detecta, estando abierta, que has retirado el permiso. Si retiras el permiso con la app cerrada, lo que ya esperaba en la cola se queda hasta que abras la app o la desinstales.
- Todo lo que se explica a continuación sobre qué hace Pacho con el aviso, qué se guarda en el movimiento y en tu dispositivo también vale para Android.

Qué hace Pacho con el aviso:
- La app extrae el importe, la divisa, el comercio o el nombre de la otra persona, la fecha, si es un gasto o un ingreso y el nombre y los últimos 4 dígitos de la tarjeta o de la cuenta.
- Si la lectura es clara y la tarjeta ya está enlazada, el movimiento se registra al momento, sin pedirte nada, con un aviso y la opción de deshacerlo.
- Si la tarjeta es nueva, la lectura es dudosa o parece un pago repetido, el movimiento queda en la campana para que lo revises. Mientras tanto no cuenta en los saldos de ninguna cuenta. Puedes aceptarlo, corregirlo o eliminarlo.
- La categoría se propone según la que usaste antes en el mismo comercio. Se calcula con tus propios movimientos.

Qué se guarda en tu movimiento:
- Los datos habituales: importe, divisa, fecha, categoría y cuenta.
- En la descripción, el comercio o, si es un Bizum o una transferencia, el nombre de la otra persona tal como lo muestra el banco. Es un dato de un tercero. Puedes cambiarlo editando el movimiento.
- El concepto de un Bizum o una transferencia no se guarda en el movimiento, pero sí forma parte del texto del aviso mientras este siga en la bandeja.
- Cuatro marcas propias de la captura: el origen (iPhone o Android), si necesita revisión, el motivo de la revisión y una huella del aviso. La huella es un código calculado con los datos del aviso para no registrar dos veces el mismo pago. No es un dato anónimo.

Qué se guarda en tu dispositivo:
- Para recordar a qué tarjeta y cuenta se refería cada pago mientras lo revisas, la app guarda en el almacenamiento local de tu dispositivo, para como mucho los 50 movimientos más recientes, el nombre y los últimos 4 dígitos de la tarjeta o cuenta, si era un gasto o un ingreso y la cuenta propuesta. Guarda también de qué fuente vino cada movimiento, para no registrar dos veces el mismo pago, y la última cuenta enlazada.
- Todo eso se borra de ese dispositivo al cerrar sesión y al eliminar tu cuenta. No se sincroniza entre dispositivos.
- La lista de cuentas en las que has activado mostrar los 4 dígitos también está solo en tu dispositivo, pero no se borra al cerrar sesión.

Cómo desactivarla:
- En Android, retira el permiso de acceso a notificaciones a Pacho en los ajustes del móvil. Sin permiso, no se leen avisos nuevos. Lo que ya espera en la cola local se borra la próxima vez que abras Pacho (o al desinstalarla); si no la abres, se queda ahí hasta que la abras, pasen 7 días o la desinstales.
- En iPhone, desactiva o borra la automatización en la app Atajos y revoca la clave en Ajustes. Sin clave, Pacho no recibe avisos nuevos.
- Desactivarla no borra los movimientos ya registrados ni los avisos que ya estén en la bandeja. Estos se borran solos, como se explica en el apartado 7.

## 4. Para qué los usamos y con qué base legal
- Prestarte el servicio, incluidas las funciones compartidas. Base: la ejecución del contrato que aceptas al registrarte (art. 6.1.b RGPD).
- Proteger las cuentas, investigar errores y abusos y hacer copias de seguridad. Base: nuestro interés legítimo en mantener el servicio seguro y disponible (art. 6.1.f RGPD).
- Guardar la prueba de lo que aceptaste, cuando aceptas los [Términos de Uso](/terms) y esta política. Base: nuestro interés legítimo en poder demostrarlo si hay una reclamación (art. 6.1.f RGPD).
- Personalizar tus tarjetas y registrar movimientos de forma automática, si activas estas funciones. Base: la ejecución del contrato, porque es un servicio que nos pides (art. 6.1.b RGPD). El nombre de otra persona que aparece en un Bizum o una transferencia solo se usa para que reconozcas tu movimiento.
- Enviarte el aviso semanal, solo si lo activas. Para elegir el texto contamos tus pagos por revisar y tus movimientos de la semana. El aviso no incluye importes, comercios ni cuentas. Base: tu consentimiento (art. 6.1.a RGPD), que retiras al apagarlo en Ajustes.
- Enviarte un aviso cuando tu atajo envía un pago con tarjeta, solo si lo activas. El aviso dice el importe, el comercio y, si lo sabemos, cuánto te queda hoy; puede verse en la pantalla bloqueada de tu móvil. Base: tu consentimiento (art. 6.1.a RGPD), que retiras al apagarlo en Ajustes.
- Enviarte un aviso cuando otra persona añade un gasto a pachas en el que participas, solo si lo activas. El aviso dice quién lo ha añadido y en qué grupo, sin importe ni concepto. Si eres tú quien añade el gasto, las personas del grupo que participan en él y tengan este aviso activado verán tu nombre en el suyo. Base: el consentimiento de quien lo recibe (art. 6.1.a RGPD), que retira al apagarlo en Ajustes.
- Medir el rendimiento de la web con Vercel Speed Insights, solo si lo aceptas. Base: tu consentimiento (art. 6.1.a RGPD).
- Responder a tus consultas. Base: el contrato o, si no eres usuario, nuestro interés legítimo en atenderte (art. 6.1.b y 6.1.f RGPD).

Las cifras y los análisis de la app se calculan para que los veas tú. No tomamos con ellos decisiones que te afecten.

## 5. Quién más puede ver tus datos
Las personas con las que compartes: tu pareja vinculada y los miembros de tus grupos ven lo que compartes con ellos.

Proveedores que trabajan para Pacho:
- Supabase: base de datos, inicio de sesión, almacenamiento, la función que recibe los avisos de pago de tu atajo y la que envía los avisos al móvil. Los datos están alojados en Irlanda.
- Vercel: alojamiento de la web y medición del rendimiento.
- GitHub: guarda las copias de seguridad, cifradas con una clave que GitHub no tiene.
- Google: correo de contacto de Pacho.

Otros servicios externos:
- Frankfurter: tipos de cambio. Tu navegador le pide monedas y fechas, nunca tus importes, y el servicio ve tu IP.
- Google y GitHub, si los eliges para iniciar sesión.
- El servicio de avisos de tu navegador, si activas algún aviso: Apple, Google, Mozilla o Microsoft. Entrega el aviso a tu dispositivo, cifrado, así que no puede leer su texto.

Autoridades: entregaremos datos a jueces, Fuerzas y Cuerpos de Seguridad u otras autoridades solo cuando la ley nos obligue.

## 6. Transferencias fuera del Espacio Económico Europeo
Vercel, GitHub y los servicios de avisos de los navegadores son de empresas de Estados Unidos, y Supabase también opera desde fuera del Espacio Económico Europeo. Por eso algunos datos pueden tratarse fuera de él. En esos casos nos apoyamos en el Marco de Privacidad de Datos UE-EE. UU., cuando el proveedor está adherido, o en las cláusulas contractuales tipo de la Comisión Europea.

Puedes pedirnos más información sobre estas garantías en el correo de contacto.

## 7. Cuánto tiempo los guardamos
- Datos de tu cuenta: hasta que la elimines.
- Diseño de tarjetas, últimos 4 dígitos y vínculos con tus cuentas: hasta que los quites o elimines la cuenta.
- Movimientos del registro automático: como cualquier otro movimiento, hasta que los borres o elimines tu cuenta. Los que eliminas desde la campana se borran como cualquier otro movimiento.
- Texto de los avisos de pago de tu atajo (la bandeja): se borra solo, a los 7 días de que la app lo procese y, si la app no llega a procesarlo, a los 30 días de recibirlo. Lo hace una tarea diaria. Borrar un movimiento no borra su aviso: este sigue esos plazos.
- Claves del atajo: hasta que las revoques o elimines tu cuenta. Una clave revocada se borra a los 90 días.
- Dirección para los avisos en el móvil: hasta que los apagues todos, cierres sesión en ese dispositivo o elimines tu cuenta. Si el dispositivo deja de aceptar avisos, se borra en el siguiente envío.
- Cola local de avisos de Android: hasta que la app los registra o los descarta, y como mucho 7 días; máximo 200 avisos. Se vacía al cerrar sesión, al eliminar tu cuenta, al cambiar de usuario y al retirar el permiso con la app abierta (con la app cerrada, al abrirla). Se borra al desinstalar la app.
- Datos de la captura en tu dispositivo: hasta que cierres sesión, elimines tu cuenta o borres los datos del sitio, salvo la lista de cuentas con los 4 dígitos visibles, que solo se borra con los datos del sitio.
- Al eliminar tu cuenta se borran en ese momento tu perfil, tus cuentas, tus movimientos, los avisos de la bandeja, las claves del atajo, la dirección para los avisos en el móvil, tus decisiones legales y tu registro de seguridad.
- IP del registro de seguridad: se borra a los 12 meses, aunque sigas teniendo cuenta. El resto del registro se mantiene hasta que elimines la cuenta.
- Copias de seguridad: tus datos pueden seguir en ellas, cifrados, hasta 30 días más. No se usan salvo para recuperar el servicio tras un fallo.
- Grupos de otras personas: si eliminas tu cuenta, o sales de un grupo en el que ya hay gastos o liquidaciones a tu nombre, tu nombre sigue apareciendo como miembro, ya sin relación con tu cuenta, para que las cuentas del grupo sigan cuadrando.
- Grupos que creaste: al eliminar tu cuenta pasan a otro miembro con cuenta, y se borran si no queda ninguno.
- Pareja: al eliminar tu cuenta se elimina el vínculo, y las metas compartidas que creaste pasan a tu pareja.
- Datos técnicos de conexión: el tiempo que fijan Vercel y Supabase en sus servicios.
- Invitaciones de pareja caducadas o aceptadas: 30 días.
- Intentos de usar códigos de invitación: 1 día.
- Correos que nos envíes: el tiempo necesario para atenderte y resolver posibles reclamaciones.

## 8. Tus derechos
Puedes pedir el acceso a tus datos, su rectificación, su supresión, su portabilidad, la limitación de su tratamiento y oponerte a él. También puedes retirar en cualquier momento un consentimiento que hayas dado, sin que eso afecte a lo hecho antes.

Cómo hacerlo:
- Descarga tus datos desde Ajustes. La descarga incluye tus cuentas y tus movimientos, con las marcas del registro automático, y los dispositivos con avisos activados, y no incluye los avisos de la bandeja ni las claves del atajo. Si los quieres, pídenoslos por correo.
- Elimina tu cuenta desde Ajustes.
- Desactiva la captura automática como se explica en el apartado 3.
- Para todo lo demás, escribe a pacho.app.oficial@gmail.com.

Es gratis y responderemos en el plazo de un mes. Podemos ampliarlo dos meses más si la petición es compleja, y te avisaríamos. Si tenemos dudas razonables sobre tu identidad, podemos pedirte algún dato para confirmarla.

Si crees que no hemos atendido bien tus derechos, puedes reclamar ante la Agencia Española de Protección de Datos: C/ Jorge Juan, 6, 28001 Madrid, www.aepd.es.

## 9. Seguridad
Las conexiones van cifradas, cada usuario solo puede acceder a sus datos y a los que le han compartido, y las copias de seguridad se guardan cifradas. Ningún sistema es infalible. Si una brecha de seguridad afectara a tus datos, la notificaremos a la Agencia Española de Protección de Datos en un máximo de 72 horas cuando corresponda, y te avisaremos si supone un riesgo alto para ti.

## 10. Edad mínima
Pacho es solo para mayores de 18 años. Si descubrimos una cuenta de un menor, la eliminaremos.

## 11. Cookies y almacenamiento local
Pacho guarda en tu dispositivo tus preferencias (tema, idioma, moneda) y lo imprescindible para funcionar. Si usas el registro automático, incluye también lo que se explica en el apartado 3 sobre lo que se guarda en tu dispositivo. Además hay una marca temporal que recuerda que acabas de continuar con Google o GitHub, para registrar tu aceptación legal cuando vuelves. En la web se guarda en `sessionStorage`; en la app móvil, en el almacén seguro del dispositivo (Keychain en iOS, Keystore en Android), junto al token de sesión.

La medición del rendimiento con Vercel Speed Insights solo se activa si la aceptas. Lo explicamos todo en la [Política de Cookies](/cookies), y puedes cambiar tu decisión cuando quieras desde «Configurar cookies».

## 12. Cambios en esta política
Si hacemos cambios importantes, actualizaremos la fecha y la versión, te avisaremos en la app y, si hace falta, te pediremos que vuelvas a aceptarla.
