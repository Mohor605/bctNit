const http = require("http")

http.createServer((req, res) => {
    res.write("hello backend")
    res.end()
}).listen(6001)