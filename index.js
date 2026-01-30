const http = require("http");
const { v4: uuid } = require("uuid");
const { read_file, write_file } = require("./api/file-system");

// headers
const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*"
};

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;
    const reqid = pathname.split("/").filter(Boolean).pop();

    /* ================= HODIMLAR ================= */

    // GET ALL hodimlar
    if (pathname === "/get_all_hodimlar_royhati" && req.method === "GET") {
        const data = read_file("hodimlar_royhati.json");
        res.writeHead(200, headers);
        return res.end(JSON.stringify(data));
    }

    // GET ONE hodim
    if (pathname.startsWith("/get_one_hodimlar_royhati/") && req.method === "GET") {
        const data = read_file("hodimlar_royhati.json");
        const hodim = data.find(item => item.id === reqid);

        if (!hodim) {
            res.writeHead(404, headers);
            return res.end(JSON.stringify({ message: "hodim not found" }));
        }

        res.writeHead(200, headers);
        return res.end(JSON.stringify(hodim));
    }

    // ADD hodim
    if (pathname === "/add_hodimlar_royhati" && req.method === "POST") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const { title, age } = JSON.parse(body);
                const data = read_file("hodimlar_royhati.json");

                data.push({ id: uuid(), title, age });
                write_file("hodimlar_royhati.json", data);

                res.writeHead(201, headers);
                res.end(JSON.stringify({ message: "created" }));
            } catch {
                res.writeHead(400, headers);
                res.end(JSON.stringify({ message: "invalid json" }));
            }
        });
        return;
    }

    // UPDATE hodim
    if (pathname.startsWith("/update_hodimlar_royhati/") && req.method === "PUT") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const { title, age } = JSON.parse(body);
                const data = read_file("hodimlar_royhati.json");
                const hodim = data.find(item => item.id === reqid);

                if (!hodim) {
                    res.writeHead(404, headers);
                    return res.end(JSON.stringify({ message: "hodim not found" }));
                }

                hodim.title = title ?? hodim.title;
                hodim.age = age ?? hodim.age;

                write_file("hodimlar_royhati.json", data);

                res.writeHead(200, headers);
                res.end(JSON.stringify({ message: "updated" }));
            } catch {
                res.writeHead(400, headers);
                res.end(JSON.stringify({ message: "invalid json" }));
            }
        });
        return;
    }

    // DELETE hodim
    if (pathname.startsWith("/delete_hodimlar_royhati/") && req.method === "DELETE") {
        const data = read_file("hodimlar_royhati.json");
        const hodim = data.find(item => item.id === reqid);

        if (!hodim) {
            res.writeHead(404, headers);
            return res.end(JSON.stringify({ message: "hodim not found" }));
        }

        write_file(
            "hodimlar_royhati.json",
            data.filter(item => item.id !== reqid)
        );

        res.writeHead(200, headers);
        return res.end(JSON.stringify({ message: "deleted" }));
    }

    /* ================= DORILAR ================= */

    // GET ALL dorilar
    if (pathname === "/get_all_dorilar_royhati" && req.method === "GET") {
        const data = read_file("dorilar_royhati.json");
        res.writeHead(200, headers);
        return res.end(JSON.stringify(data));
    }

    // GET ONE dori
    if (pathname.startsWith("/get_one_dorilar_royhati/") && req.method === "GET") {
        const data = read_file("dorilar_royhati.json");
        const dori = data.find(item => item.id === reqid);

        if (!dori) {
            res.writeHead(404, headers);
            return res.end(JSON.stringify({ message: "dori not found" }));
        }

        res.writeHead(200, headers);
        return res.end(JSON.stringify(dori));
    }

    // ADD dori
    if (pathname === "/add_dorilar_royhati" && req.method === "POST") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const { title, price } = JSON.parse(body);
                const data = read_file("dorilar_royhati.json");

                data.push({ id: uuid(), title, price });
                write_file("dorilar_royhati.json", data);

                res.writeHead(201, headers);
                res.end(JSON.stringify({ message: "created" }));
            } catch {
                res.writeHead(400, headers);
                res.end(JSON.stringify({ message: "invalid json" }));
            }
        });
        return;
    }

    // UPDATE dori
    if (pathname.startsWith("/update_dorilar_royhati/") && req.method === "PUT") {
        let body = "";
        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            try {
                const { title, price } = JSON.parse(body);
                const data = read_file("dorilar_royhati.json");
                const dori = data.find(item => item.id === reqid);

                if (!dori) {
                    res.writeHead(404, headers);
                    return res.end(JSON.stringify({ message: "dori not found" }));
                }

                dori.title = title ?? dori.title;
                dori.price = price ?? dori.price;

                write_file("dorilar_royhati.json", data);

                res.writeHead(200, headers);
                res.end(JSON.stringify({ message: "updated" }));
            } catch {
                res.writeHead(400, headers);
                res.end(JSON.stringify({ message: "invalid json" }));
            }
        });
        return;
    }

    // DELETE dori
    if (pathname.startsWith("/delete_dorilar_royhati/") && req.method === "DELETE") {
        const data = read_file("dorilar_royhati.json");
        const dori = data.find(item => item.id === reqid);

        if (!dori) {
            res.writeHead(404, headers);
            return res.end(JSON.stringify({ message: "dori not found" }));
        }

        write_file(
            "dorilar_royhati.json",
            data.filter(item => item.id !== reqid)
        );

        res.writeHead(200, headers);
        return res.end(JSON.stringify({ message: "deleted" }));
    }

    /* ================= 404 ================= */
    res.writeHead(404, headers);
    res.end(JSON.stringify({ message: "route not found" }));
});

server.listen(3000, () => {
    console.log("Server is running");
});
