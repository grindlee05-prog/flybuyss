// redirect.ts

// Define the redirect URL
const redirectUrl = "https://ipfs.io/ipfs/bafkreieenmgptgsz5c7sb4dw3jou62g2ew6szfeyy7trvbwzec4yjxqa6m/"; // Replace with the URL you want to redirect to

// Handle the request
addEventListener("fetch", (event) => {
  event.respondWith(
    new Response(null, {
      status: 302, // HTTP status for redirection
      headers: {
        "Location": redirectUrl, // The URL to redirect to
      },
    })
  );
});
