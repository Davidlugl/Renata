// Recibe el formulario de contacto y lo envía por correo con la API de Gmail.
//
// Variables de entorno que se configuran en Vercel (nunca en el código):
//   GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN
//   CONTACT_TO: correo que recibe los mensajes

const LIMITS = { nombre: 100, email: 200, celular: 30, mensaje: 3000 };
const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[a-z]{2,}$/i;
const PHONE = /^[\d\s+().-]{7,30}$/;

const reply = (status, body) => Response.json(body, { status });

function toBase64(text) {
    let binary = '';
    new TextEncoder().encode(text).forEach(byte => { binary += String.fromCharCode(byte); });
    return btoa(binary);
}

// Devuelve los datos limpios, o null si alguno falta o no es válido
function validate(input) {
    const data = {};
    for (const [field, max] of Object.entries(LIMITS)) {
        const value = typeof input?.[field] === 'string' ? input[field].trim() : '';
        if (!value || value.length > max) return null;
        data[field] = value;
    }
    return EMAIL.test(data.email) && PHONE.test(data.celular) ? data : null;
}

function buildMessage(data, to) {
    const body = [
        `Nombre: ${data.nombre}`,
        `Email: ${data.email}`,
        `Celular: ${data.celular}`,
        '',
        data.mensaje
    ].join('\n');

    // En los encabezados solo entra el email, ya validado: así nadie puede inyectar destinatarios
    return [
        `To: ${to}`,
        `Reply-To: ${data.email}`,
        'Subject: Nuevo mensaje de contacto - Renata Tacos',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        toBase64(body).replace(/.{76}/g, '$&\r\n')
    ].join('\r\n');
}

async function getAccessToken(env) {
    const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        body: new URLSearchParams({
            client_id: env.GOOGLE_CLIENT_ID,
            client_secret: env.GOOGLE_CLIENT_SECRET,
            refresh_token: env.GOOGLE_REFRESH_TOKEN,
            grant_type: 'refresh_token'
        })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(`Google no aceptó las credenciales: ${result.error}`);
    return result.access_token;
}

async function sendEmail(data, env) {
    const token = await getAccessToken(env);
    const raw = toBase64(buildMessage(data, env.CONTACT_TO))
        .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ raw })
    });
    if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(`Gmail respondió ${response.status}: ${result?.error?.message}`);
    }
}

export async function POST(request) {
    let input;
    try {
        input = await request.json();
    } catch {
        return reply(400, { error: 'invalid' });
    }

    // Campo trampa: las personas no lo ven, los bots suelen llenarlo
    if (input?.website) return reply(200, { ok: true });

    const data = validate(input);
    if (!data) return reply(400, { error: 'invalid' });

    const env = process.env;
    const missing = ['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REFRESH_TOKEN', 'CONTACT_TO']
        .filter(name => !env[name]);
    if (missing.length) {
        console.error('Faltan variables de entorno:', missing.join(', '));
        return reply(500, { error: 'config' });
    }

    try {
        await sendEmail(data, env);
        return reply(200, { ok: true });
    } catch (error) {
        console.error(error.message);
        return reply(502, { error: 'send' });
    }
}
