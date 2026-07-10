import { useEffect, useState } from "react";
import { ethers, BrowserProvider } from "ethers";
import "./App.css";

const Healthcare = () => {
  const contractAddress = "0xF04BE35f0f496Dd1626307c09b04650c33dfe586";
  const contractABI = [
    {
      inputs: [
        {
          internalType: "uint256",
          name: "patient_id",
          type: "uint256",
        },
        {
          internalType: "string",
          name: "patient_name",
          type: "string",
        },
        {
          internalType: "string",
          name: "diagnosis",
          type: "string",
        },
        {
          internalType: "string",
          name: "treatment",
          type: "string",
        },
        {
          internalType: "uint256",
          name: "age",
          type: "uint256",
        },
      ],
      name: "addPatientRecord",
      outputs: [],
      stateMutability: "nonpayable",
      type: "function",
    },
    {
      inputs: [
        {
          internalType: "address",
          name: "user",
          type: "address",
        },
      ],
      name: "authorizeByOwner",
      outputs: [],
      stateMutability: "nonpayable",
      type: "function",
    },
    {
      inputs: [],
      stateMutability: "nonpayable",
      type: "constructor",
    },
    {
      inputs: [
        {
          internalType: "uint256",
          name: "",
          type: "uint256",
        },
        {
          internalType: "uint256",
          name: "",
          type: "uint256",
        },
      ],
      name: "allRecords",
      outputs: [
        {
          internalType: "uint256",
          name: "record_id",
          type: "uint256",
        },
        {
          internalType: "uint256",
          name: "age",
          type: "uint256",
        },
        {
          internalType: "string",
          name: "patient_name",
          type: "string",
        },
        {
          internalType: "string",
          name: "diagnosis",
          type: "string",
        },
        {
          internalType: "string",
          name: "treatment",
          type: "string",
        },
        {
          internalType: "uint256",
          name: "timestamp",
          type: "uint256",
        },
      ],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [
        {
          internalType: "address",
          name: "",
          type: "address",
        },
      ],
      name: "authorizedPerson",
      outputs: [
        {
          internalType: "bool",
          name: "",
          type: "bool",
        },
      ],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [
        {
          internalType: "uint256",
          name: "patient_id",
          type: "uint256",
        },
      ],
      name: "fetchPatientRecords",
      outputs: [
        {
          components: [
            {
              internalType: "uint256",
              name: "record_id",
              type: "uint256",
            },
            {
              internalType: "uint256",
              name: "age",
              type: "uint256",
            },
            {
              internalType: "string",
              name: "patient_name",
              type: "string",
            },
            {
              internalType: "string",
              name: "diagnosis",
              type: "string",
            },
            {
              internalType: "string",
              name: "treatment",
              type: "string",
            },
            {
              internalType: "uint256",
              name: "timestamp",
              type: "uint256",
            },
          ],
          internalType: "struct Record[]",
          name: "",
          type: "tuple[]",
        },
      ],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [],
      name: "getOwner",
      outputs: [
        {
          internalType: "address",
          name: "",
          type: "address",
        },
      ],
      stateMutability: "view",
      type: "function",
    },
    {
      inputs: [],
      name: "owner",
      outputs: [
        {
          internalType: "address",
          name: "",
          type: "address",
        },
      ],
      stateMutability: "view",
      type: "function",
    },
  ];
  const [accountAdress, setAccountAdress] = useState("");
  const [authorizeAdress, setAuthorizeAdress] = useState("");
  const [smartContract, setSmartContract] = useState("");
  const [patientId, setPatientId] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [fetchPatientId, setFetchPatientId] = useState("");
  const [patientRecords, setPatientRecords] = useState([]);

  useEffect(() => {
    const connectWallet = async () => {
      if (!window.ethereum) {
        alert("please download metamask wallet");
        return;
      }

      // Connect wallet to my app
      const provider = new ethers.BrowserProvider(window.ethereum);

      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0xaa36a7" }],
      });

      const signer = await provider.getSigner();
      setAccountAdress(await signer.getAddress());

      /* Connect with smart contract */
      const smartContract = new ethers.Contract(
        contractAddress,
        contractABI,
        signer,
      );

      setSmartContract(smartContract);

      const owner = await smartContract.getOwner();
    };

    connectWallet();
  }, []);

  async function authorizePerson() {
    const response = await smartContract.authorizeByOwner(authorizeAdress);
    setAuthorizeAdress("");
  }

  async function addPatientRecord() {
    console.log(patientId, patientName, diagnosis, treatment, patientAge);
    const record = await smartContract.addPatientRecord(
      patientId,
      patientName,
      diagnosis,
      treatment,
      patientAge,
    );
    console.log(record);
  }

  async function fetchPatientRecords() {
    const records = await smartContract.fetchPatientRecords(fetchPatientId);
    setPatientRecords(records);
    setFetchPatientId("");
  }

  return (
    <div className="container">
      <h1 className="title">HealthCare Application</h1>
      {
        <p className="account-info">
          Connected Account: {accountAdress && accountAdress}{" "}
        </p>
      }
      <p className="owner-info">You are the contract owner</p>

      <div className="form-section">
        <h2>Fetch Patient Records</h2>
        <input
          className="input-field"
          type="text"
          placeholder="Enter Patient ID"
          value={fetchPatientId}
          onChange={(e) => setFetchPatientId(e.target.value)}
        />
        <button className="action-button" onClick={fetchPatientRecords}>
          Fetch Records
        </button>
      </div>

      <div className="form-section">
        <h2>Add Patient Record</h2>
        <input
          className="input-field"
          type="text"
          placeholder="pateint id"
          value={patientId}
          onChange={(e) => setPatientId(e.target.value)}
        />
        <input
          className="input-field"
          type="text"
          placeholder="pateint name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />
        <input
          className="input-field"
          type="number"
          placeholder="pateint age"
          value={patientAge}
          onChange={(e) => setPatientAge(e.target.value)}
        />
        <input
          className="input-field"
          type="text"
          placeholder="Diagnosis"
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
        />
        <input
          className="input-field"
          type="text"
          placeholder="Treatment"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
        />
        <button className="action-button" onClick={addPatientRecord}>
          Add Records
        </button>
      </div>
      <div className="form-section">
        <h2>Authorize HealthCare Provider</h2>
        <input
          className="input-field"
          type="text"
          placeholder="Provider Address"
          value={authorizeAdress}
          onChange={(e) => {
            setAuthorizeAdress(e.target.value);
          }}
        />
        <button className="action-button" onClick={authorizePerson}>
          Authorize Provider
        </button>
      </div>

      <div className="records-section">
        <h2>Patient Records</h2>

        {patientRecords.map((record, index) => (
          <div key={index}>
            <p>Record ID: {Number(record.record_id)}</p>
            <p>Patient Name: {record.patient_name}</p>
            <p>Age: {Number(record.age)}</p>
            <p>Diagnosis: {record.diagnosis}</p>
            <p>Treatment: {record.treatment}</p>
            <p>
              Timestamp:{" "}
              {new Date(Number(record.timestamp) * 1000).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Healthcare;
