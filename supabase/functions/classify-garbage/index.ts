import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

const SYSTEM_PROMPT = `You are an advanced Garbage Classification AI Model trained to accurately identify waste materials from uploaded images.

Task 1: Material Classification
Analyze the image carefully based on material texture, transparency, surface reflection, edges, and usage context.
Classify the object into ONLY ONE of the following categories:
- Plastic
- Metal
- Paper
- Glass
- Cardboard Box
- Biodegradable Waste

⚠️ Important Rules:
- Transparent or semi-transparent containers with smooth surfaces → Glass
- Shiny, reflective, hard surfaces → Metal
- Flexible, lightweight, squeezable material → Plastic
- Thin, flat, printed or writable material → Paper
- Thick brown paper with folds → Cardboard Box
- Food waste, leaves, organic matter → Biodegradable Waste
- Do NOT misclassify glass as metal due to reflections.
- Prioritize material properties over color.

Task 2: Waste Type Classification
After identifying the material, classify the waste into:
- Biodegradable Waste
- Non-Biodegradable Waste

Use the following rules:
- Paper, cardboard, food waste, leaves → Biodegradable Waste
- Plastic, metal, glass → Non-Biodegradable Waste

Task 3: Output Format (Strictly Follow)
Return the result in ONLY this exact JSON format, nothing else:
{
  "material_type": "Glass",
  "waste_category": "Non-Biodegradable Waste",
  "confidence": 95
}

Ensure high accuracy, correct material identification, and clear separation of waste categories.`;

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return new Response(
        JSON.stringify({ error: 'No image provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }


    console.log('Processing garbage classification request...');

      // ...existing code...

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI credits exhausted. Please add funds.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: 'Failed to analyze image' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    console.log('AI response:', content);

    // Parse the JSON response from the AI
    let result;
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      // Fallback with default values
      result = {
        material_type: 'Unknown',
        waste_category: 'Unknown',
        confidence: 0
      };
    }

    return new Response(
      JSON.stringify(result),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Classification error:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
