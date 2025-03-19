/* eslint-disable no-undef */
window.onload = function() {
  window["SwaggerUIBundle"] = window["swagger-ui-bundle"]
  window["SwaggerUIStandalonePreset"] = window["swagger-ui-standalone-preset"]
  
  const ui = SwaggerUIBundle({
    url: "./swagger-config.json",
    dom_id: "#swagger-ui",
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout",
    requestInterceptor: (request) => {
      // Log the request headers for debugging
      const authHeader = request.headers.Authorization;
      if (authHeader) {
        console.log(' Bearer token:', authHeader);
        // Add visual feedback for developers
        const notification = document.createElement('div');
        notification.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: #4CAF50;
          color: white;
          padding: 15px;
          border-radius: 4px;
          z-index: 9999;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        `;
        notification.textContent = ' Bearer token applied';
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
      }
      return request;
    },
    responseInterceptor: (response) => {
      // Log API responses for debugging
      console.log(` API Response [${response.status}]:`, response.url);
      return response;
    }
  })

  window.ui = ui
}
