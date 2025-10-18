import { BookStoreService } from "./bookStore.js";

const service = new BookStoreService();

const logSection = (title) => {
  console.log("\n============================");
  console.log(title);
  console.log("============================");
};

(async () => {
  try {
    // Task 1: Get the book list available in the shop
    logSection("Task 1: Get the book list available in the shop");
    console.log(await service.getAllBooks());

    // Task 2: Get book by ISBN
    logSection("Task 2: Get books based on ISBN");
    console.log(await service.getBookByIsbn("978000000001"));

    // Task 3: Get books by author
    logSection("Task 3: Get all books by Author");
    console.log(await service.getBooksByAuthor("Alice Johnson"));

    // Task 4: Get books by title
    logSection("Task 4: Get all books based on Title");
    console.log(await service.getBooksByTitle("Express"));

    // Task 5: Get book review
    logSection("Task 5: Get book Review");
    console.log(await service.getBookReviews("978000000001"));

    // Task 6: Register new user
    logSection("Task 6: Register New user");
    console.log(await service.registerUser("newuser", "securepass"));

    // Task 7: Login as registered user
    logSection("Task 7: Login as a Registered user");
    console.log(await service.login("newuser", "securepass"));

    // Task 8: Add or modify review
    logSection("Task 8: Add/Modify a book review");
    console.log(
      await service.addOrModifyReview(
        "978000000001",
        4,
        "Updated insights on JavaScript."
      )
    );

    // Task 9: Delete review
    logSection("Task 9: Delete book review added by that particular user");
    console.log(await service.deleteReview("978000000001"));

    // Task 10: Get all books using async callback function
    logSection("Task 10: Get all books – Using async callback function");
    await new Promise((resolve) => {
      service.getAllBooksAsyncCallback((error, result) => {
        if (error) {
          console.error(error);
        } else {
          console.log(result);
        }
        resolve();
      });
    });

    // Task 11: Search by ISBN using Promises
    logSection("Task 11: Search by ISBN – Using Promises");
    console.log(await service.searchByIsbnPromise("978000000002"));

    // Task 12: Search by Author
    logSection("Task 12: Search by Author");
    console.log(await service.searchByAuthorAsync("Alice Johnson"));

    // Task 13: Search by Title
    logSection("Task 13: Search by Title");
    console.log(await service.searchByTitleAsync("Mastering"));

    // Task 14: Submission of Project GitHub Link is a documentation step.
    logSection("Task 14: Submission of Project GitHub Link");
    console.log("Please upload the project to GitHub and share the repository link.");
  } catch (error) {
    console.error("Error executing tasks:", error.message);
  }
})();