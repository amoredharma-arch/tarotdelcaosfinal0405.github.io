// ESTRELLAS ANIMADAS
const starsContainer = document.getElementById('stars');
for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.width = Math.random() * 3 + 'px';
    star.style.height = star.style.width;
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    starsContainer.appendChild(star);
}

// BASE DE DATOS DE HORÓSCOPOS
const horoscopeData = {
    aries: {
        symbol: '♈',
        name: 'Aries',
        element: '🔥 Fuego',
        planet: '♂️ Marte',
        predictions: [
            'El caos te favorece hoy. Tu energía ardiente atraerá oportunidades inesperadas. Mantén tu espíritu guerrero alerta.',
            'Las llamas del destino arden con intensidad. Un desafío se presentará, pero tu valentía te llevará a la victoria.',
            'El cosmos te invita a liderar. Tu fuerza interior brillará y otros seguirán tu luz en la oscuridad.',
            'Hoy el universo conspira a tu favor. Una decisión impulsiva podría abrir puertas que creías cerradas para siempre.',
            'La energía del caos fluye intensamente. Es momento de tomar riesgos calculados y conquistar tus miedos.'
        ],
        lucky: ['Rojo oscuro', 'Martes', '7', 'Espada'],
        advice: 'Canaliza tu fuego interior hacia tus metas. El caos es tu aliado.'
    },
    tauro: {
        symbol: '♉',
        name: 'Tauro',
        element: '🌍 Tierra',
        planet: '♀ Venus',
        predictions: [
            'La estabilidad que buscas está cerca. El caos te enseñará el valor de la paciencia en medio de la tormenta.',
            'Tus raíces son profundas. Hoy descubrirás que lo material y lo espiritual pueden coexistir en armonía caótica.',
            'Venus te susurra secretos de abundancia. Una oportunidad financiera surgirá de las sombras del destino.',
            'El universo te pide que confíes en tu intuición terrenal. Lo que parece imposible se volverá tangible.',
            'Hoy el caos te regala momentos de placer inesperado. Permite que tus sentidos se deleiten con los misterios.'
        ],
        lucky: ['Verde esmeralda', 'Viernes', '6', 'Pentáculo'],
        advice: 'Encuentra belleza en el caos. Tu fortaleza es tu mayor tesoro.'
    },
    geminis: {
        symbol: '♊',
        name: 'Géminis',
        element: '💨 Aire',
        planet: '☿ Mercurio',
        predictions: [
            'Tu mente dual navegará entre dos mundos hoy. El caos te revelará verdades ocultas en las palabras no dichas.',
            'La comunicación será tu arma más poderosa. Un mensaje desde el otro lado del velo cambiará tu perspectiva.',
            'Las energías caóticas estimulan tu curiosidad. Hoy aprenderás un secreto que transformará tu comprensión del universo.',
            'Tu naturaleza cambiante es tu fortaleza. Fluye con el caos y descubrirás nuevas dimensiones de tu ser.',
            'Los vientos del destino soplan a tu favor. Una conexión inesperada traerá conocimiento ancestral a tu vida.'
        ],
        lucky: ['Amarillo brillante', 'Miércoles', '5', 'Pluma'],
        advice: 'Escucha tanto el silencio como las palabras. El caos habla en ambos.'
    },
    cancer: {
        symbol: '♋',
        name: 'Cáncer',
        element: '🌊 Agua',
        planet: '☽ Luna',
        predictions: [
            'Las mareas del caos mueven tu mundo emocional. Hoy tus sentimientos te guiarán hacia verdades profundas.',
            'La luna llena ilumina los rincones oscuros de tu alma. Abraza tus emociones, incluso las más caóticas.',
            'Tu intuición está en su punto máximo. El caos te revelará visiones del futuro a través de tus sueños.',
            'El hogar y el corazón se entrelazan hoy. Una revelación familiar traerá claridad a un misterio antiguo.',
            'Las aguas del destino fluyen en tu dirección. Confía en tus instintos maternales y protectores.'
        ],
        lucky: ['Plateado lunar', 'Lunes', '2', 'Copa'],
        advice: 'Tus emociones son tu brújula. Navega el caos con tu corazón.'
    },
    leo: {
        symbol: '♌',
        name: 'Leo',
        element: '🔥 Fuego',
        planet: '☉ Sol',
        predictions: [
            'Tu luz interior brilla más que nunca en medio del caos. Hoy serás el faro que guía a otros en la oscuridad.',
            'El sol del destino te corona con gloria. Un reconocimiento inesperado llegará desde el reino de las sombras.',
            'Tu carisma magnético atrae energías poderosas. El universo conspira para elevarte a nuevas alturas.',
            'Hoy el caos te regala el poder de la creatividad infinita. Expresa tu alma sin miedo al juicio.',
            'Tu corazón leonino late al ritmo del cosmos. Una pasión olvidada renacerá con fuerza renovada.'
        ],
        lucky: ['Dorado solar', 'Domingo', '1', 'Cetro'],
        advice: 'Brilla sin temor. El caos necesita tu luz para existir.'
    },
    virgo: {
        symbol: '♍',
        name: 'Virgo',
        element: '🌍 Tierra',
        planet: '☿ Mercurio',
        predictions: [
            'Tu mente analítica encontrará patrones en el caos. Hoy descubrirás orden donde otros solo ven desorden.',
            'La perfección que buscas existe en la imperfección del caos. Acepta lo incierto como parte del plan divino.',
            'Mercurio te susurra secretos de sanación. Tu habilidad para ayudar será crucial para alguien cercano.',
            'El universo premia tu dedicación. Un proyecto que parecía perdido encontrará su camino hacia el éxito.',
            'Hoy el caos te enseña que no todo debe ser controlado. Suelta las riendas y deja que la magia fluya.'
        ],
        lucky: ['Verde oliva', 'Miércoles', '5', 'Libro'],
        advice: 'Encuentra la perfección en el caos. Tu sabiduría es tu guía.'
    },
    libra: {
        symbol: '♎',
        name: 'Libra',
        element: '💨 Aire',
        planet: '♀ Venus',
        predictions: [
            'El equilibrio y el caos danzan juntos hoy. Tu habilidad para armonizar opuestos traerá paz a situaciones turbulentas.',
            'Venus te regala el don de la diplomacia cósmica. Serás el puente entre mundos que parecían irreconciliables.',
            'La belleza surge del caos hoy. Tu sentido estético te llevará a crear algo verdaderamente mágico.',
            'Las relaciones toman un giro místico. Una conexión kármica se revelará ante tus ojos.',
            'Hoy el universo te pide que confíes en la justicia cósmica. Lo que parece injusto se equilibrará naturalmente.'
        ],
        lucky: ['Rosa pastel', 'Viernes', '6', 'Balanza'],
        advice: 'El caos y el orden son dos caras de la misma moneda. Acepta ambos.'
    },
    escorpio: {
        symbol: '♏',
        name: 'Escorpio',
        element: '🌊 Agua',
        planet: '♇ Plutón',
        predictions: [
            'Tu poder transformador alcanza su cúspide. El caos es tu elemento natural, úsalo para renacer de tus cenizas.',
            'Los secretos del universo se revelan ante ti. Hoy penetrarás los velos de misterio con tu mirada hipnótica.',
            'Plutón te concede el poder de la alquimia emocional. Transforma el dolor en poder, la oscuridad en luz.',
            'Tu intensidad magnética atrae situaciones extremas. Abraza el caos y sal fortalecido de la tormenta.',
            'El ave fénix dentro de ti está lista para volar. Una transformación profunda está en marcha.'
        ],
        lucky: ['Negro profundo', 'Martes', '8', 'Serpiente'],
        advice: 'Abraza la oscuridad, pues en ella encontrarás tu verdadero poder.'
    },
    sagitario: {
        symbol: '♐',
        name: 'Sagitario',
        element: '🔥 Fuego',
        planet: '♃ Júpiter',
        predictions: [
            'Tu espíritu aventurero encuentra nuevos horizontes en el caos. Un viaje, físico o espiritual, cambiará tu destino.',
            'Júpiter expande tu conciencia más allá de lo conocido. Hoy comprenderás verdades filosóficas profundas.',
            'La flecha de tu destino apunta hacia lo desconocido. Ten fe y dispara sin miedo al vacío.',
            'Tu optimismo contagioso ilumina el camino de otros. El universo te recompensará con experiencias extraordinarias.',
            'El caos te invita a explorar territorios espirituales inexplorados. La sabiduría ancestral te llama.'
        ],
        lucky: ['Púrpura real', 'Jueves', '3', 'Flecha'],
        advice: 'Lanza tu flecha al cosmos. El caos guiará su camino.'
    },
    capricornio: {
        symbol: '♑',
        name: 'Capricornio',
        element: '🌍 Tierra',
        planet: '♄ Saturno',
        predictions: [
            'Tu determinación encuentra estructura en el caos. Hoy construirás algo duradero sobre cimientos místicos.',
            'Saturno te enseña que el tiempo es una ilusión en el caos. La paciencia traerá recompensas inesperadas.',
            'Tu ambición se alinea con fuerzas cósmicas superiores. El éxito que buscas está más cerca de lo que crees.',
            'La montaña que escalas tiene secretos ocultos. En la cima encontrarás no solo éxito, sino iluminación.',
            'Hoy el caos te regala la sabiduría de los antiguos. Tu legado comienza a tomar forma.'
        ],
        lucky: ['Gris oscuro', 'Sábado', '8', 'Montaña'],
        advice: 'Construye tu imperio sobre el caos. Tu disciplina es tu magia.'
    },
    acuario: {
        symbol: '♒',
        name: 'Acuario',
        element: '💨 Aire',
        planet: '♅ Urano',
        predictions: [
            'Tu naturaleza revolucionaria abraza el caos como aliado. Hoy romperás cadenas que no sabías que existían.',
            'Urano te concede visiones del futuro. Lo que hoy parece locura, mañana será considerado genialidad.',
            'Tu mente única ve patrones que otros ignoran. El caos te revelará innovaciones que cambiarán tu mundo.',
            'La libertad que anhelas está en tu interior. Hoy el universo te libera de ataduras invisibles.',
            'Tu conexión con lo colectivo se intensifica. Una causa humanitaria te llamará desde las sombras.'
        ],
        lucky: ['Turquesa eléctrico', 'Sábado', '11', 'Rayo'],
        advice: 'Sé el cambio que el caos necesita. Tu visión es revolucionaria.'
    },
    piscis: {
        symbol: '♓',
        name: 'Piscis',
        element: '🌊 Agua',
        planet: '♆ Neptuno',
        predictions: [
            'Tu conexión con el universo etéreo alcanza nuevas profundidades. El caos te habla en sueños y visiones.',
            'Neptuno disuelve las fronteras entre realidades. Hoy caminarás entre mundos con gracia mística.',
            'Tu empatía cósmica te convierte en sanador de almas. El caos te usará como canal de luz divina.',
            'Los océanos del inconsciente te revelan tesoros ocultos. Sumérgete sin miedo en tus profundidades.',
            'Tu naturaleza dual nada entre el caos y la serenidad. Hoy encontrarás el balance perfecto.'
        ],
        lucky: ['Azul marino', 'Jueves', '12', 'Pez'],
        advice: 'Fluye con el caos como el agua. Tu sensibilidad es tu superpoder.'
    }
};

// FUNCIÓN PARA MOSTRAR HORÓSCOPO
function showHoroscope() {
    const select = document.getElementById('zodiacSign');
    const result = document.getElementById('horoscopeResult');
    const sign = select.value;

    if (!sign) {
        result.classList.remove('show');
        return;
    }

    const data = horoscopeData[sign];
    const randomPrediction = data.predictions[Math.floor(Math.random() * data.predictions.length)];

    result.innerHTML = `
        <div class="horoscope-content">
            <h3>${data.symbol} ${data.name} ${data.symbol}</h3>
            <div class="horoscope-text">
                <p>${randomPrediction}</p>
            </div>
            <div class="horoscope-details">
                <div class="detail-item">
                    <strong>Elemento:</strong>
                    <span>${data.element}</span>
                </div>
                <div class="detail-item">
                    <strong>Planeta regente:</strong>
                    <span>${data.planet}</span>
                </div>
                <div class="detail-item">
                    <strong>Color de poder:</strong>
                    <span>${data.lucky[0]}</span>
                </div>
                <div class="detail-item">
                    <strong>Día favorable:</strong>
                    <span>${data.lucky[1]}</span>
                </div>
                <div class="detail-item">
                    <strong>Número místico:</strong>
                    <span>${data.lucky[2]}</span>
                </div>
                <div class="detail-item">
                    <strong>Símbolo de poder:</strong>
                    <span>${data.lucky[3]}</span>
                </div>
            </div>
            <div class="horoscope-text" style="margin-top: 20px; background: rgba(255, 255, 255, 0.15);">
                <strong>Consejo del Caos:</strong>
                <p style="margin-top: 10px;">${data.advice}</p>
            </div>
        </div>
    `;

    result.classList.add('show');
}

// FUNCIÓN PARA REVELAR CARTAS
function revealCard(card) {
    const messages = [
        "El caos te habla... Escucha con atención",
        "Las sombras revelan un mensaje para ti",
        "Tu destino se entrelaza con el misterio",
        "El universo conspira a tu favor",
        "Una verdad oculta está por revelarse",
        "El poder del caos fluye a través de ti"
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    alert(randomMessage);

    card.style.animation = 'pulse 0.5s';
    setTimeout(() => {
        card.style.animation = '';
    }, 500);
}

// FUNCIÓN PARA LECTURA DE TAROT
function doReading() {
    const readings = [
        "🌙 La Luna te dice: Un secreto será revelado pronto. Mantén tus ojos abiertos.",
        "⚡ El Rayo advierte: Un cambio repentino transformará tu camino.",
        "🔥 El Fuego augura: Tu pasión te guiará hacia nuevas oportunidades.",
        "💀 La Muerte promete: Un ciclo termina, otro comienza. Abraza la transformación.",
        "👁️ El Ojo observa: La verdad que buscas está más cerca de lo que crees.",
        "🌟 Las Estrellas predicen: El universo conspira para que alcances tus sueños.",
        "⚔️ La Espada señala: El conflicto traerá claridad. Confía en tu fuerza interior.",
        "🕯️ La Vela ilumina: La sabiduría ancestral guía tus pasos en la oscuridad.",
        "🌹 La Rosa susurra: El amor y la belleza florecerán en medio del caos.",
        "🗝️ La Llave revela: Una puerta cerrada se abrirá cuando menos lo esperes."
    ];

    const reading = readings[Math.floor(Math.random() * readings.length)];
    alert("🔮 TU LECTURA DEL TAROT DEL CAOS 🔮\n\n" + reading);
}

// FUNCIÓN PARA PREDICCIÓN DEL DÍA
function showPrediction() {
    const predictions = [
        "Hoy el caos te favorece. Un encuentro inesperado cambiará tu perspectiva.",
        "Las energías oscuras se alinean. Confía en tu intuición más que nunca.",
        "El velo entre mundos es delgado hoy. Presta atención a las señales.",
        "Tu poder interior está en su apogeo. Es momento de tomar decisiones importantes.",
        "Los espíritus ancestrales te protegen. Camina con confianza hacia lo desconocido.",
        "Una sincronicidad mágica ocurrirá hoy. Mantente alerta a las coincidencias.",
        "El cosmos te envía mensajes a través de los sueños. Recuerda lo que viste anoche.",
        "Hoy es un día de transformación. Abraza los cambios con valentía.",
        "Las estrellas se alinean para revelar un misterio antiguo. Escucha con el corazón.",
        "El caos te regala un día de claridad mental. Tus decisiones serán acertadas."
    ];

    const prediction = predictions[Math.floor(Math.random() * predictions.length)];
    alert("⭐ PREDICCIÓN DEL DÍA ⭐\n\n" + prediction);
}
