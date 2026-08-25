export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    /*
     * =====================================================
     * CONTACT API
     * POST /api/contact
     * =====================================================
     */
    if (url.pathname === "/api/contact") {

      // Handle CORS preflight if required.
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: corsHeaders()
        });
      }

      if (request.method !== "POST") {
        return jsonResponse(
          {
            success: false,
            error: "Method not allowed"
          },
          405
        );
      }

      try {
        const data = await request.json();

        const name = String(data.name || "").trim();
        const phone = String(data.phone || "").trim();
        const email = String(data.email || "").trim();
        const model = String(data.model || "").trim();
        const source = String(data.source || "").trim();
        const submittedAt = String(data.submitted_at || "").trim();

        /*
         * Basic validation
         */
        if (!name || !phone || !email || !model) {
          return jsonResponse(
            {
              success: false,
              error: "Name, phone, email and printer model are required."
            },
            422
          );
        }

        const leadId =
          "lead:" +
          Date.now() +
          ":" +
          crypto.randomUUID();

        // Lead data
        const lead = {
          id: leadId,
          name,
          phone,
          email,
          model,
          source,
          submitted_at: submittedAt,
          created_at: new Date().toISOString()
        };

        console.log("NEW WEBSITE LEAD", {
          name,
          phone,
          email,
          model,
          source,
          submittedAt
        });

        await env.Binding_test.put(
          leadId,
          JSON.stringify(lead)
        );

        console.log("NEW WEBSITE LEAD SAVED", leadId);

        return jsonResponse({
          success: true,
          message: "Contact details received successfully.",
          id: leadId
        });

      } catch (error) {

        console.error("Contact API error:", error);

        return jsonResponse(
          {
            success: false,
            error: "Invalid request."
          },
          400
        );
      }
    }

    /*
     * =====================================================
     * STATIC WEBSITE
     * =====================================================
     */
    return env.ASSETS.fetch(request);
  }
};


/*
 * =====================================================
 * JSON RESPONSE
 * =====================================================
 */
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders()
    }
  });
}


/*
 * =====================================================
 * CORS
 * =====================================================
 *
 * Since hp.html and /api/contact are on the same
 * apextechnologies.uk domain, CORS isn't strictly
 * necessary.
 *
 * It is included here so the API also works if you
 * later host the frontend separately.
 */
function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "https://apextechnologies.uk",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}