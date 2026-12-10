
const dns = require("node:dns");

// Use Google Public DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

dns.resolveSrv(
  "_mongodb._tcp.cluster0.eqvhhcv.mongodb.net",
  (error, addresses) => {
    if (error) {
      console.error("DNS Error:", error);
      return;
    }

    console.log("MongoDB SRV Records:", addresses);
  }
);
