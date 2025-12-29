import React from "react";

const MyBooks = ({ borrow, handleBorrowedBook }) => {
  return (
    <section className="py-5" style={{ background: "#F0F4F8" }}>
      <div className="container">
        <h3 className="fw-bold text-center text-primary mb-4">
          My Borrowed Books
        </h3>

        {borrow.length === 0 ? (
          <h5 className="text-center text-muted">No Books Available</h5>
        ) : (
          <table className="table table-bordered bg-white">
            <thead className="table-primary text-center">
              <tr>
                <th>Cover</th>
                <th>Title</th>
                <th>Qty</th>
                <th>Remove</th>
              </tr>
            </thead>

            <tbody>
              {borrow.map((b) => (
                <tr key={b.id} className="text-center">
                  <td>
                    <img src={b.image} width="60" height="70" alt="" />
                  </td>
                  <td className="fw-bold">{b.title}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger me-2"
                      onClick={() => handleBorrowedBook(b, "removeQty")}
                    >
                      −
                    </button>
                    <strong>{b.qty}</strong>
                    <button
                      className="btn btn-sm btn-success ms-2"
                      onClick={() => handleBorrowedBook(b, "add")}
                    >
                      +
                    </button>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleBorrowedBook(b, "delete")}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};

export default MyBooks;
