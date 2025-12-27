const { Board, Led } = require("johnny-five"); // Importação correta das classes
const { SerialPort } = require("serialport");
const { Firmata } = require("firmata-io");

const portaCOM = "COM5";

// Criamos a conexão manual
const board = new Board({
  io: new Firmata(new SerialPort({
    path: portaCOM,
    baudRate: 57600 // Padrão do Firmata
  })),
  repl: false // Opcional: desativa o terminal interativo se não for usar
});

board.on("ready", () => {
  console.log("🚀 Segunda volta: CONECTADO com sucesso!");
  
  const led = new Led(13);
  led.blink(500); 
  
  console.log("O LED deve estar piscando agora.");
});

board.on("error", (err) => {
  console.error("❌ Algo deu errado desta vez:", err.message);
});