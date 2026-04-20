export default function DonorCard({ donor, requests, setRequests }) {
    const handleRequest = () => {
      setRequests((prev) => ({
        ...prev,
        [donor.id]: true,
      }));
    };
  
    return (
      <div className="card">
        <h3>{donor.name}</h3>
        <p><strong>Blood:</strong> {donor.bloodGroup}</p>
        <p><strong>City:</strong> {donor.city}</p>
  
        <p className={donor.available ? "available" : "unavailable"}>
          {donor.available ? "Available" : "Unavailable"}
        </p>
  
        <button
          onClick={handleRequest}
          disabled={!donor.available || requests[donor.id]}
        >
          {requests[donor.id] ? "Request Sent ✅" : "Request Help"}
        </button>
      </div>
    );
  }