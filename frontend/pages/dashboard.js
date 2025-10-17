import { useEffect, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import Link from "next/link";
import { useRouter } from "next/router";
<nav style={{ marginBottom: "20px" }}>
  <Link href="/add-agent" style={{ marginRight: "10px" }}>Add Agent</Link>
  <Link href="/upload">Upload CSV</Link>
</nav>

export default function Dashboard() {
  const [agents, setAgents] = useState([]);
  const [lists, setLists] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("token");
    if (!token) {
      router.push("/"); // redirect to login
      return;
    }

    const headers = { Authorization: `Bearer ${token}` };

    // Fetch agents
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/agents`, { headers })
      .then((res) => setAgents(res.data))
      .catch(() => alert("Failed to fetch agents"));

    // Fetch distributed lists
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/distributed`, { headers })
      .then((res) => setLists(res.data))
      .catch(() => console.log("No lists yet"));
  }, [router]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <nav style={{ marginBottom: "20px" }}>
        <Link href="/add-agent">Add Agent</Link> |{" "}
        <Link href="/upload">Upload List</Link>
      </nav>

      <h2>Agents</h2>
      <ul>
        {agents.map((a) => (
          <li key={a._id}>
            {a.name} - {a.email}
          </li>
        ))}
      </ul>

      <h2>Distributed Lists</h2>
      {lists.map((batch) => (
        <div
          key={batch._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <p>
            <b>Agent:</b> {batch.agent.name}
          </p>
          <ul>
            {batch.items.map((i, idx) => (
              <li key={idx}>
                {i.firstName} - {i.phone}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

