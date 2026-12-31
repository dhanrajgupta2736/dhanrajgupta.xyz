// credchain-config.js v3
// UPDATE contractAddress after redeploying StudentCredentials v3

const CREDCHAIN_CONFIG = {

  // ← UPDATE this after redeploying the new contract on Fuji
  // ← UPDATE after redeploying v4 contract on Fuji
  contractAddress: "0x8C77a60746699C566Ec94774C920e113816ADE20",

  backendUrl: "https://credchain-backend-production.up.railway.app",

  rpcUrl:      "https://api.avax-test.network/ext/bc/C/rpc",
  chainId:     43113,
  chainName:   "Avalanche Fuji Testnet",
  explorerUrl: "https://testnet.snowtrace.io",

  abi: [
    {"inputs":[],"stateMutability":"nonpayable","type":"constructor"},
    {
      "inputs":[
        {
          "components":[
            {"internalType":"string","name":"prn","type":"string"},
            {"internalType":"string","name":"studentName","type":"string"},
            {"internalType":"string","name":"courseName","type":"string"},
            {"internalType":"string","name":"sgpa","type":"string"},
            {"internalType":"string","name":"gradeLabel","type":"string"},
            {"internalType":"string","name":"semester","type":"string"},
            {"internalType":"string","name":"examTitle","type":"string"}
          ],
          "internalType":"tuple","name":"info","type":"tuple"
        },
        {
          "components":[
            {"internalType":"string[]","name":"codes","type":"string[]"},
            {"internalType":"string[]","name":"names","type":"string[]"},
            {"internalType":"string[]","name":"types","type":"string[]"},
            {"internalType":"string[]","name":"credits","type":"string[]"},
            {"internalType":"string[]","name":"grades","type":"string[]"},
            {"internalType":"string[]","name":"results","type":"string[]"}
          ],
          "internalType":"tuple","name":"subj","type":"tuple"
        }
      ],
      "name":"issueCredential","outputs":[],"stateMutability":"nonpayable","type":"function"
    },
    {
      "inputs":[{"internalType":"string","name":"prn","type":"string"}],
      "name":"verifyByPRN",
      "outputs":[
        {"internalType":"uint256","name":"id","type":"uint256"},
        {"internalType":"string","name":"studentName","type":"string"},
        {"internalType":"string","name":"courseName","type":"string"},
        {"internalType":"string","name":"sgpa","type":"string"},
        {"internalType":"string","name":"gradeLabel","type":"string"},
        {"internalType":"string","name":"semester","type":"string"},
        {"internalType":"string","name":"examTitle","type":"string"},
        {"internalType":"uint256","name":"issuedAt","type":"uint256"},
        {"internalType":"bool","name":"isValid","type":"bool"},
        {"internalType":"bool","name":"exists","type":"bool"},
        {"internalType":"address","name":"issuedBy","type":"address"}
      ],
      "stateMutability":"view","type":"function"
    },
    {
      "inputs":[{"internalType":"uint256","name":"id","type":"uint256"}],
      "name":"verifyById",
      "outputs":[
        {"internalType":"string","name":"prn","type":"string"},
        {"internalType":"string","name":"studentName","type":"string"},
        {"internalType":"string","name":"courseName","type":"string"},
        {"internalType":"string","name":"sgpa","type":"string"},
        {"internalType":"string","name":"gradeLabel","type":"string"},
        {"internalType":"uint256","name":"issuedAt","type":"uint256"},
        {"internalType":"bool","name":"isValid","type":"bool"},
        {"internalType":"address","name":"issuedBy","type":"address"}
      ],
      "stateMutability":"view","type":"function"
    },
    {
      "inputs":[{"internalType":"string","name":"prn","type":"string"}],
      "name":"getSubjectCount",
      "outputs":[{"internalType":"uint256","name":"","type":"uint256"}],
      "stateMutability":"view","type":"function"
    },
    {
      "inputs":[
        {"internalType":"string","name":"prn","type":"string"},
        {"internalType":"uint256","name":"index","type":"uint256"}
      ],
      "name":"getSubject",
      "outputs":[
        {"internalType":"string","name":"courseCode","type":"string"},
        {"internalType":"string","name":"courseName","type":"string"},
        {"internalType":"string","name":"courseType","type":"string"},
        {"internalType":"string","name":"credits","type":"string"},
        {"internalType":"string","name":"grade","type":"string"},
        {"internalType":"string","name":"result","type":"string"}
      ],
      "stateMutability":"view","type":"function"
    },
    {
      "inputs":[{"internalType":"string","name":"prn","type":"string"}],
      "name":"revokeByPRN","outputs":[],"stateMutability":"nonpayable","type":"function"
    },
    {
      "inputs":[{"internalType":"string","name":"prn","type":"string"}],
      "name":"prnIssued",
      "outputs":[{"internalType":"bool","name":"","type":"bool"}],
      "stateMutability":"view","type":"function"
    },
    {"inputs":[],"name":"totalCredentials","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
    {"inputs":[],"name":"admin","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},
    {"anonymous":false,"inputs":[{"indexed":false,"internalType":"uint256","name":"id","type":"uint256"},{"indexed":false,"internalType":"string","name":"prn","type":"string"},{"indexed":false,"internalType":"string","name":"studentName","type":"string"},{"indexed":false,"internalType":"address","name":"issuedBy","type":"address"}],"name":"CredentialIssued","type":"event"},
    {"anonymous":false,"inputs":[{"indexed":false,"internalType":"string","name":"prn","type":"string"}],"name":"CredentialRevoked","type":"event"}
  ]
};
