const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const ASSISTANT_ID = 'as_7830c10a-d3c3-48aa-af23-fde6dfb39011';
const CALLBOOK_API_URL = `https://api.callbook.ai/crm/webhook/new_call/api/${ASSISTANT_ID}`;

app.post('/make-call', async (req, res) => {
    const { phone, name, age, address, food } = req.body;

    console.log(`📞 Enviando solicitud corregida -> ${name}`);

    const payload = {
        // --- CAMPOS OBLIGATORIOS (Para que la API no de error) ---
        "phone": phone,
        "name": name,   // <--- ESTA LÍNEA FALTABA Y CAUSABA EL ERROR "INVALID_INPUT"

        // --- CAMPOS PARA EL GUION (Para que la IA diga Chía y Pizza) ---
        // Deben coincidir EXACTAMENTE con las llaves que viste en tu dashboard {LLAVE}
        "NOMBRE": name,
        "DIRECCION": address,
        "EDAD": String(age),
        "COMIDA FAVORITA": food, // Javascript acepta espacios en las llaves si usas comillas

        // --- RESPALDO DE CONTEXTO ---
        "key1": `El usuario vive en ${address} y su comida favorita es ${food}.`,
        "key2": "INSTRUCCION: Usa los datos de arriba."
    };

    try {
        const response = await axios.post(CALLBOOK_API_URL, payload, {
            headers: { 'Content-Type': 'application/json' }
        });
        
        console.log('✅ ¡Éxito! Llamada enviada correctamente:', response.data);
        res.status(200).json({ success: true, data: response.data });

    } catch (error) {
        // Imprimimos el error completo para depurar
        console.error('❌ Error de Callbook:', error.response ? error.response.data : error.message);
        res.status(500).json({ success: false, message: 'Error en la petición a Callbook' });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 SERVIDOR CORREGIDO: http://localhost:${PORT}`);
});