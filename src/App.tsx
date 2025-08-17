import React, { useState } from "react";
import InputField from "./components/InputField";
import DataTable from "./components/DataTable";

const App: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [data, setData] = useState([
    { name: "Vishnu", email: "vishnu@example.com" },
    { name: "Harshini", email: "harshini@example.com" },
  ]);

  const [selectedRows, setSelectedRows] = useState<any[]>([]);

  const columns = [
    { key: "1", title: "Name", dataIndex: "name" as "name", sortable: true },
    { key: "2", title: "Email", dataIndex: "email" as "email", sortable: true },
  ];

  const addRow = () => {
    if (name && email) {
      setData([...data, { name, email }]);
      setName("");
      setEmail("");
    } else {
      alert("Please enter both name and email!");
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-5">React UI Assignment</h1>

      <InputField
        label="Name"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <InputField
        label="Email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
        onClick={addRow}
      >
        Add Row
      </button>

      <div className="mt-10">
        <DataTable
          data={data}
          columns={columns}
          selectable
          onRowSelect={(rows) => setSelectedRows(rows)}
        />
      </div>
    </div>
  );
};

export default App;
