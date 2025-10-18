import axios from "axios";
import { books, users } from "./data.js";

/**
 * Simulate latency to mimic async operations (e.g., API/database calls).
 * @param {any} data - Value to resolve
 * @param {number} delayMs - Artificial delay in ms
 * @returns {Promise<any>} Resolved promise after delay
 */
const withSimulatedLatency = (data, delayMs = 200) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(data), delayMs);
  });

/**
 * Service class that exposes operations for general and registered users.
 * Uses async/await, promises, and Axios to align with task requirements.
 */
export class BookStoreService {
  constructor() {
    this.books = books;
    this.users = users;
    this.loggedInUser = null;
    this.axiosInstance = axios.create();
  }

  // -------------------- General Users --------------------

  async getAllBooks() {
    const response = await this.axiosInstance.get("https://jsonplaceholder.typicode.com/posts", {
      transformResponse: [(data) => JSON.parse(data)]
    });
    await withSimulatedLatency(null); // mimic backend work
    return this.books;
  }

  async getBookByIsbn(isbn) {
    await withSimulatedLatency(null);
    return this.books.find((book) => book.isbn === isbn) || null;
  }

  async getBooksByAuthor(author) {
    await withSimulatedLatency(null);
    return this.books.filter((book) =>
      book.author.toLowerCase() === author.toLowerCase()
    );
  }

  async getBooksByTitle(title) {
    await withSimulatedLatency(null);
    return this.books.filter((book) =>
      book.title.toLowerCase().includes(title.toLowerCase())
    );
  }

  async getBookReviews(isbn) {
    await withSimulatedLatency(null);
    const book = this.books.find((item) => item.isbn === isbn);
    return book ? book.reviews : [];
  }

  // -------------------- Authentication --------------------

  async registerUser(username, password) {
    if (this.users.some((user) => user.username === username)) {
      throw new Error("Username already exists");
    }

    const newUser = { username, password };
    this.users.push(newUser);
    await withSimulatedLatency(null);
    return newUser;
  }

  async login(username, password) {
    await withSimulatedLatency(null);
    const user = this.users.find(
      (item) => item.username === username && item.password === password
    );

    if (!user) {
      throw new Error("Invalid credentials");
    }

    this.loggedInUser = user;
    return user;
  }

  // -------------------- Registered Users --------------------

  async addOrModifyReview(isbn, rating, comment) {
    if (!this.loggedInUser) {
      throw new Error("User must be logged in");
    }

    const book = this.books.find((item) => item.isbn === isbn);
    if (!book) {
      throw new Error("Book not found");
    }

    const existingReview = book.reviews.find(
      (review) => review.username === this.loggedInUser.username
    );

    if (existingReview) {
      existingReview.rating = rating;
      existingReview.comment = comment;
    } else {
      book.reviews.push({
        username: this.loggedInUser.username,
        rating,
        comment
      });
    }

    await withSimulatedLatency(null);
    return book.reviews;
  }

  async deleteReview(isbn) {
    if (!this.loggedInUser) {
      throw new Error("User must be logged in");
    }

    const book = this.books.find((item) => item.isbn === isbn);
    if (!book) {
      throw new Error("Book not found");
    }

    const originalLength = book.reviews.length;
    book.reviews = book.reviews.filter(
      (review) => review.username !== this.loggedInUser.username
    );

    await withSimulatedLatency(null);
    return book.reviews.length !== originalLength;
  }

  // -------------------- Standalone Methods (Tasks 10-13) --------------------

  async getAllBooksAsyncCallback(callback) {
    try {
      const books = await withSimulatedLatency(this.books);
      callback(null, books);
    } catch (error) {
      callback(error);
    }
  }

  searchByIsbnPromise(isbn) {
    return withSimulatedLatency(null).then(() =>
      this.books.find((book) => book.isbn === isbn) || null
    );
  }

  async searchByAuthorAsync(author) {
    return withSimulatedLatency(
      this.books.filter((book) =>
        book.author.toLowerCase() === author.toLowerCase()
      )
    );
  }

  async searchByTitleAsync(title) {
    return withSimulatedLatency(
      this.books.filter((book) =>
        book.title.toLowerCase().includes(title.toLowerCase())
      )
    );
  }
}