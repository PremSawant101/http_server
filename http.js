import http from 'http';

http.createServer((request, response) => {

    const method = request.method;
    const path = request.url;

    console.log(method, path);

    if (path === "/" && method === "GET") {
        response.write('<h1>Welcome to Home Page</h1>');
        response.end();
    }
    else if (path === "/about" && method === "GET") {
        response.write('<h1>Welcome to AboutUs Page</h1>');
        response.end();
    }
    else if (path === "/contact" && method === "GET") {
        response.write('<h1>Welcome to ContactUs Page</h1>');
        response.end();
    }
    else {
        response.write('<h1>Page Not Found</h1>');
        response.end();
    }

}).listen(3000);

console.log('Server started on port 3000');