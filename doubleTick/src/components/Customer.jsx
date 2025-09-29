import React, { useEffect, useMemo, useState, useCallback } from "react";
import "./customer.css";

// Generate 1M dummy records
const generateData = () => {
  const data = [];
  for (let i = 0; i < 1_000_000; i++) {
    data.push({
      id: i + 1,
      name: `Customer Name ${i + 1}`,
      phone: `+91${String(9000000000 + (i % 1000000000))}`,
      email: `customer${i + 1}@example.com`,
      score: (i % 100) + 1,
      lastMessageAt: `July ${(i % 28) + 1}, 2024, 12:${(i % 60)
        .toString()
        .padStart(2, "0")} PM`,
      addedBy: `Admin ${(i + 1) % 50}`,
      avatar: `https://i.pravatar.cc/150?img=${(i % 50) + 1}`, // fast dummy avatars
    });
  }
  return data;
};

const Customer = () => {
  const [allData] = useState(generateData); // static dummy data
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [displayData, setDisplayData] = useState([]);
  const [visibleCount, setVisibleCount] = useState(30);

  const handleSearch = useCallback(
    debounce((val) => setSearch(val), 250),
    []
  );

  const filteredData = useMemo(() => {
    let data = allData;

    if (search) {
      const lower = search.toLowerCase();
      data = data.filter(
        (d) =>
          d.name.toLowerCase().includes(lower) ||
          d.email.toLowerCase().includes(lower) ||
          d.phone.includes(lower)
      );
    }

    if (sortConfig.key) {
      data = [...data].sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return data;
  }, [allData, search, sortConfig]);

  useEffect(() => {
    setDisplayData(filteredData.slice(0, visibleCount));
  }, [filteredData, visibleCount]);

  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 50 >=
        document.documentElement.scrollHeight
      ) {
        setVisibleCount((prev) => prev + 30);
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
  };

  return (
    <div className="cust-container">
      <div className="name">All Customers <span className="green-number">{filteredData.length}</span></div>
      <div className="name-container">
        <div className="search-wrapper">
          <button className="search-button">
            <img src="./test_Search-3.svg" alt="search" />
          </button>
          <input
            type="text"
            placeholder="Search Customers"
            className="search-input"
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>
        <div className="dropdown">
          <button className="dropbtn">
            <img src="/test_Filter.svg" alt="" />
            Add Filters
          </button>
          <div className="dropdown-content">
            <a href="#">Filter 1</a>
            <a href="#">Filter 2</a>
            <a href="#">Filter 3</a>
            <a href="#">Filter 4</a>
          </div>
        </div>
      </div>

      <table className="customer-table">
        <thead>
          <tr>
            <th></th>
            <th onClick={() => handleSort("name")}>Customer</th>
            <th onClick={() => handleSort("score")}>Score</th>
            <th onClick={() => handleSort("email")}>Email</th>
            <th onClick={() => handleSort("lastMessageAt")}>Last message sent at</th>
            <th onClick={() => handleSort("addedBy")}>Added by</th>
          </tr>
        </thead>
        <tbody>
          {displayData.map((d) => (
            <tr key={d.id}>
              <td>
                <input type="checkbox" />
              </td>
              <td>
                <div className="cust-info">
                  <img src={d.avatar} alt={d.name} className="avatar" />
                  <div>
                    <div className="cust-name">{d.name}</div>
                    <div className="cust-phone">{d.phone}</div>
                  </div>
                </div>
              </td>
              <td>{d.score}</td>
              <td>{d.email}</td>
              <td>{d.lastMessageAt}</td>
              <td>{d.addedBy}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export default Customer;
