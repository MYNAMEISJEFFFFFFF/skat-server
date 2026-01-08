const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http, {
    cors: {
        origin: "*"
    }
});

const PORT = process.env.PORT || 3000;

// einfache Raum-Verwaltung
io.on("connection", socket => {
    console.log("Spieler verbunden:", socket.id);

    socket.on("joinRoom", room => {
        socket.join(room);
        console.log(`Spieler ${socket.id} in Raum ${room}`);
        socket.to(room).emit("playerJoined");
    });

    socket.on("playMove", data => {
        // data = { room, move }
        socket.to(data.room).emit("playMove", data.move);
    });

    socket.on("disconnect", () => {
        console.log("Spieler getrennt:", socket.id);
    });
});

http.listen(PORT, () => {
    console.log("Server läuft auf Port", PORT);
});
