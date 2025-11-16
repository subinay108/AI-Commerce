import Groq from "groq-sdk";

const groq = new Groq({ 
  apiKey: process.env.GROQ_API,  // dangerouslyAllowBrowser: true // This might be needed if running in a browser environment
});

// Placeholder for instructionSet - you might want to define this elsewhere or fetch from a config
const instructionSet: { [key: string]: string } = {
  extractSearchParams: "Extract search parameters (category, price_min, price_max, features, query) from the given natural language query. Respond with a JSON object. Only include a parameter if a valid value is found for it. For price, extract numerical values. For features, extract keywords. For category, identify product categories from the following list: 'Electronics', 'Accessories', 'Wearables', 'Home & Kitchen'.",
  classifyQuery: "Classify the user's query into one of the following categories: 'general question', 'product description', 'review', 'product comparison', or 'product recommendation'. If the query is about a product or implies a product search (e.g., 'show me phones', 'compare laptops', 'reviews for X'), classify it into the most appropriate product-related category. Only classify as 'general question' if it's clearly not about products. Respond with a single category name.",
  generalAnswer: "Provide a general answer to the user's query. The user is asking a general question, not related to a product search."
};

// Placeholder for buildPrompt - you might want to define this elsewhere
function buildPrompt(action: string, prompt: string): string {
  return `Action: ${action}\nPrompt: ${prompt}`;
}

function cleanAIResponse(response: string): string {
  const jsonRegex = /```json\n([\s\S]*?)\n```/;
  const match = response.match(jsonRegex);
  if (match && match[1]) {
    return match[1];
  }
  return response;
}

async function groqai(action:string, prompt:string):Promise<string> {
  if(action == ""){
    throw "action can't be empty";
  }else if(prompt == ""){
    throw "prompt can't be empty";
  }

  const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: instructionSet[action],
        },
        {
          role: "user",
          content: buildPrompt(action, prompt),
        },
      ],
      model: "llama-3.1-8b-instant", // Don't change this
    });
    return completion.choices[0]?.message?.content || "";
}

export interface SearchParams {
  category?: string;
  price_min?: number;
  price_max?: number;
  features?: string[];
  query?: string;
}

export async function getSearchParamsFromAI(query: string): Promise<SearchParams> {
  try {
    const aiResponse = await groqai("extractSearchParams", query);
    const cleanedResponse = cleanAIResponse(aiResponse);
    const params = JSON.parse(cleanedResponse);
    
    // Ensure price values are numbers
    if (params.price_min) params.price_min = parseInt(params.price_min, 10);
    if (params.price_max) params.price_max = parseInt(params.price_max, 10);

    return params;
  } catch (error) {
    console.error("Error extracting search parameters with Groq AI:", error);
    // Fallback to simple keyword-based approach if AI fails
    const params: SearchParams = {};
    const lowerCaseQuery = query.toLowerCase();

    // Extract category
    if (lowerCaseQuery.includes('phone') || lowerCaseQuery.includes('smartphone')) {
      params.category = 'Electronics';
    } else if (lowerCaseQuery.includes('laptop')) {
      params.category = 'Electronics';
    } else if (lowerCaseQuery.includes('headphone')) {
      params.category = 'Accessories';
    }

    // Extract price
    const priceRegex = /under\s*₹?(\d+)/;
    const priceMatch = lowerCaseQuery.match(priceRegex);
    if (priceMatch && priceMatch[1]) {
      params.price_max = parseInt(priceMatch[1], 10);
    }

    // Extract features
    if (lowerCaseQuery.includes('good camera')) {
      params.features = ['camera'];
    }

    // If no specific parameters are found, use the whole query for a text search
    if (Object.keys(params).length === 0) {
      params.query = query;
    }
    return params;
  }
}

export { groqai };