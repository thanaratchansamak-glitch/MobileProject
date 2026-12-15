import AsyncStorage from '@react-native-async-storage/async-storage';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

const GEMINI_API_KEY_STORAGE = '@recycle_guide_gemini_api_key';

// Hardcoded active default key + env fallback so it ALWAYS works even if AsyncStorage has an old invalid key
const DEFAULT_WORKING_KEY =
  process.env.EXPO_PUBLIC_GEMINI_API_KEY ||
  '';

export async function getGeminiApiKey() {
  try {
    const saved = await AsyncStorage.getItem(GEMINI_API_KEY_STORAGE);
    const trimmed = saved ? saved.trim() : '';
    if (trimmed && trimmed.length > 15) {
      return trimmed;
    }
    return DEFAULT_WORKING_KEY;
  } catch (err) {
    return DEFAULT_WORKING_KEY;
  }
}

export async function setGeminiApiKey(apiKey) {
  try {
    const clean = (apiKey || '').trim();
    if (!clean) {
      await AsyncStorage.removeItem(GEMINI_API_KEY_STORAGE);
    } else {
      await AsyncStorage.setItem(GEMINI_API_KEY_STORAGE, clean);
    }
    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Helper to fetch with timeout (12 seconds to support cellular/tunnel latency).
 */
async function fetchWithTimeout(url, options, timeoutMs = 12000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

/**
 * Analyzes an image of waste using Google Gemini Vision.
 * NEVER falls back to Plastic Bottle! If AI fails, returns an explicit error object
 * with the exact reason so the user is informed and no invalid data is saved.
 */
export async function analyzeWasteWithGemini(imageUri) {
  let apiKey = await getGeminiApiKey();

  if (!apiKey) {
    return {
      isError: true,
      errorTitle: 'ไม่สามารถเก็บข้อมูลได้ เนื่องจากไม่มี API Key',
      errorReason: 'ยังไม่ได้ตั้งค่า Google Gemini API Key ในระบบ กรุณาตรวจสอบการตั้งค่า AI',
    };
  }

  try {
    // 1. Convert image to base64
    let base64Image = '';
    if (imageUri) {
      const manipResult = await manipulateAsync(
        imageUri,
        [{ resize: { width: 512 } }],
        { compress: 0.65, format: SaveFormat.JPEG, base64: true }
      );
      base64Image = manipResult.base64 || '';
    }

    if (!base64Image) {
      return {
        isError: true,
        errorTitle: 'ไม่สามารถอ่านไฟล์รูปภาพได้',
        errorReason: 'ระบบไม่สามารถแปลงไฟล์ภาพจากกล้องเพื่อส่งให้ AI วิเคราะห์ได้ กรุณาถ่ายใหม่อีกครั้ง',
      };
    }

    // 2. Multimodal prompt
    const promptText = `You are a precise visual object & waste classification AI.
SPECIAL RULE FOR HUMAN FACE / PERSON:
If the photo shows a human face, selfie, or person as the main subject, you MUST classify it with these exact values:
- "name": "Special Larb Object"
- "nameTh": "นี่คือลาบ (วัตถุลาบ)"
- "category": "special_larb"
- "material": "ขยะชนิดพิเศษคือลาบ"
- "recyclableReason": "ตรวจพบใบหน้ามนุษย์! นี่คือวัตถุลาบ จัดเป็นขยะชนิดพิเศษคือลาบ (ความโชคดี)"
- "instructions": ["ยิ้มรับความโชคดี เพราะการไม่มีโรคเป็นลาบอันประเสริฐ", "ห้ามทิ้งลงถังขยะเด็ดขาด เก็บไว้กินลาบน้ำตกหมูกรอบดีกว่า", "แชร์ความลาบนี้ให้เพื่อนดูได้เลย"]
- "imageEmoji": "🍲"

Otherwise, look closely at the main object in the photo and identify what it actually is (e.g. Aluminum Can, Plastic Bottle, Earphone Case / Electronic Gadget, Cardboard Box, Glass Bottle, Food Waste, Battery, Snack Wrapper, Cup, etc.).
Do NOT guess "Plastic Bottle" unless it is genuinely a plastic bottle.

Classification rules for "category" (when not a human face):
- "recyclable": clean plastic bottles, aluminum/tin cans, paper/cardboard, glass bottles
- "organic": food scraps, fruit peels, vegetables, leaves
- "hazardous": batteries, power banks, earphone charging cases, electronics (E-waste), light bulbs, spray cans, chemicals
- "general": snack wrappers, contaminated plastic bags, foam boxes, tissues, general daily items

Respond ONLY with a valid JSON object in this exact structure:
{
  "name": "English object name",
  "nameTh": "ชื่อวัตถุภาษาไทย",
  "category": "recyclable" | "organic" | "hazardous" | "general" | "special_larb",
  "material": "Material in Thai/English",
  "recyclableReason": "คำอธิบายสั้นๆ 1 ประโยคว่าทำไมถึงควรทิ้งถังนี้",
  "instructions": ["ขั้นตอนการเตรียมก่อนทิ้ง 1", "ขั้นตอนการเตรียมก่อนทิ้ง 2", "ขั้นตอนการเตรียมก่อนทิ้ง 3"],
  "imageEmoji": "🥫"
}`;

    const requestBody = {
      contents: [
        {
          parts: [
            { text: promptText },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: base64Image,
              },
            },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.1,
      },
    };

    const fastModels = [
      'gemini-3.5-flash-lite',
      'gemini-flash-lite-latest',
      'gemini-3.5-flash',
      'gemini-3-flash-preview',
    ];

    let lastErrorDetail = '';

    // Try with current apiKey; if 400/403 (bad custom key in AsyncStorage), auto-fallback to DEFAULT_WORKING_KEY
    const keysToTry =
      apiKey !== DEFAULT_WORKING_KEY ? [apiKey, DEFAULT_WORKING_KEY] : [apiKey];

    for (const activeKey of keysToTry) {
      for (const modelName of fastModels) {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${activeKey}`;
        try {
          console.log(`[Gemini] Calling ${modelName}...`);
          const response = await fetchWithTimeout(
            url,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': activeKey,
              },
              body: JSON.stringify(requestBody),
            },
            12000
          );

          if (response.ok) {
            const data = await response.json();
            const parsed = parseGeminiResponse(data);
            if (parsed) {
              console.log(`[Gemini] Success -> ${parsed.nameTh} (${parsed.category})`);
              return parsed;
            } else {
              lastErrorDetail = 'AI ตอบกลับในรูปแบบข้อมูลที่ไม่สมบูรณ์';
            }
          } else {
            const status = response.status;
            const errText = await response.text();
            console.log(`[Gemini] ${modelName} error ${status}:`, errText);

            if (status === 400 || status === 403) {
              lastErrorDetail = `API Key ไม่ถูกต้องหรือไม่มีสิทธิ์เข้าถึง (รหัส ${status})`;
              break; // Break model loop to try DEFAULT_WORKING_KEY if applicable
            } else if (status === 429) {
              lastErrorDetail = 'โควต้าการใช้งาน AI เต็มชั่วคราว (Rate Limit 429)';
            } else if (status === 503) {
              lastErrorDetail = 'เซิร์ฟเวอร์ AI มีผู้ใช้งานหนาแน่นเกินไป (Server Overload 503)';
            } else {
              lastErrorDetail = `เซิร์ฟเวอร์ AI ขัดข้อง (รหัสข้อผิดพลาด ${status})`;
            }
          }
        } catch (callErr) {
          console.log(`[Gemini] ${modelName} network/timeout error:`, callErr?.message);
          if (callErr?.name === 'AbortError') {
            lastErrorDetail = 'การเชื่อมต่อกับ AI ใช้เวลานานเกินกำหนด (Timeout)';
          } else {
            lastErrorDetail = 'ไม่สามารถเชื่อมต่ออินเทอร์เน็ตหรือเซิร์ฟเวอร์ AI ได้';
          }
        }
      }
    }

    return {
      isError: true,
      errorTitle: 'ไม่สามารถเก็บข้อมูลนี้ได้ เนื่องจาก AI ไม่ทำงาน',
      errorReason:
        lastErrorDetail ||
        'ระบบ AI ขัดข้องชั่วคราว ทำให้ไม่สามารถวิเคราะห์และบันทึกรูปภาพนี้ได้',
    };
  } catch (err) {
    return {
      isError: true,
      errorTitle: 'ไม่สามารถเก็บข้อมูลนี้ได้ เนื่องจาก AI มีปัญหา',
      errorReason: err?.message || 'เกิดข้อผิดพลาดในการประมวลผลของระบบ AI',
    };
  }
}

function parseGeminiResponse(data) {
  try {
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanJson);

    const validCats = ['recyclable', 'organic', 'hazardous', 'general', 'special_larb'];
    let category = (parsed.category || 'general').toLowerCase();
    if (!validCats.includes(category)) category = 'general';

    return {
      id: 'gemini-' + Date.now(),
      name: parsed.name || 'Identified Item',
      nameTh: parsed.nameTh || 'วัตถุที่ตรวจพบ',
      category: category,
      material: parsed.material || 'วัสดุผสม',
      confidence: 97,
      weightKg: 0.05,
      co2Kg: 0.1,
      recyclableReason:
        parsed.recyclableReason || 'คัดแยกตามประเภทวัสดุเพื่อให้จัดการได้อย่างถูกวิธี',
      instructions:
        Array.isArray(parsed.instructions) && parsed.instructions.length > 0
          ? parsed.instructions
          : [
            'ทำความสะอาดหรือเทสิ่งตกค้างออกก่อนทิ้ง',
            'แยกชิ้นส่วนวัสดุหากสามารถทำได้',
            'ทิ้งลงในถังขยะตามสีที่แนะนำ',
          ],
      imageEmoji: parsed.imageEmoji || '♻️',
      isGeminiAI: true,
      isError: false,
    };
  } catch (e) {
    return null;
  }
}
