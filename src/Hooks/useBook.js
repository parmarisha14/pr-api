import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:3000";

const useBook = () => {
  const [book, setBook] = useState({});
  const [list, setList] = useState([]);
  const [borrow, setBorrow] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
    fetchBorrow();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get(`${API}/books`);
    setList(res.data);
  };

  const fetchBorrow = async () => {
    const res = await axios.get(`${API}/borrow`);
    setBorrow(res.data);
  };

  const handleSubmit = async (bookData) => {
    if (bookData.id) {
      await axios.patch(`${API}/books/${bookData.id}`, bookData);
    } else {
      await axios.post(`${API}/books`, {
        ...bookData,
        quantity: bookData.quantity || 1
      });
    }
    setBook({});
    fetchBooks();
    navigate("/admin/view-book");
  };

  const handleEdit = (id) => {
    const data = list.find((b) => b.id === id);
    setBook(data);
    navigate("/admin/add-book");
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/books/${id}`);
    fetchBooks();
    fetchBorrow();
  };

  const handleBorrowedBook = async (item, action) => {
    const bookData = list.find((b) => b.id === item.id || b.id === item.bookId);
    const borrowed = borrow.find((b) => b.bookId === bookData?.id);

    if (!bookData) return;

    if (action === "add") {
      if (borrow.reduce((s, b) => s + b.qty, 0) >= 5)
        return alert("Max 5 books allowed");

      if (bookData.quantity <= 0)
        return alert("Out of stock");

      await axios.patch(`${API}/books/${bookData.id}`, {
        quantity: bookData.quantity - 1
      });

      if (borrowed) {
        await axios.patch(`${API}/borrow/${borrowed.id}`, {
          qty: borrowed.qty + 1
        });
      } else {
        await axios.post(`${API}/borrow`, {
          bookId: bookData.id,
          title: bookData.title,
          image: bookData.image,
          qty: 1
        });
      }
    }

    if (action === "removeQty" && borrowed) {
      await axios.patch(`${API}/books/${bookData.id}`, {
        quantity: bookData.quantity + 1
      });

      if (borrowed.qty === 1) {
        await axios.delete(`${API}/borrow/${borrowed.id}`);
      } else {
        await axios.patch(`${API}/borrow/${borrowed.id}`, {
          qty: borrowed.qty - 1
        });
      }
    }

    if (action === "delete" && borrowed) {
      await axios.patch(`${API}/books/${bookData.id}`, {
        quantity: bookData.quantity + borrowed.qty
      });
      await axios.delete(`${API}/borrow/${borrowed.id}`);
    }

    fetchBooks();
    fetchBorrow();
  };

  return {
    book,
    setBook,
    list,
    borrow,
    handleSubmit,
    handleEdit,
    handleDelete,
    handleBorrowedBook
  };
};

export default useBook;
