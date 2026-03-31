using backend.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Query;

namespace backend.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class AmazonController : ControllerBase
    {
        private AmazonDbContext _amazonContext;
        public AmazonController(AmazonDbContext temp) => _amazonContext = temp;
        //{
        //    _amazonContext = temp;      You can use the brackets or the lambda syntax
        //}

        [HttpGet("AllBooks")]
        public IActionResult GetBooks(string? searchTerm, string sortBy = "title", int pageSize = 5, int pageNumber = 1, [FromQuery] List<string>? categories = null)
        {

            var query = _amazonContext.Books.AsQueryable();

            if (categories != null && categories.Any())
            {
                query = query.Where(b => categories.Contains(b.Category));
            }

            // 1. Filter
            if (!string.IsNullOrWhiteSpace(searchTerm))
            {
                query = query.Where(b => b.Title.ToLower().Contains(searchTerm.ToLower()));
            }

            // 2. Sort (The #notcoveredinthevideos logic)
            if (sortBy.ToLower() == "title_desc")
            {
                query = query.OrderByDescending(b => b.Title);
            }
            else
            {
                query = query.OrderBy(b => b.Title); // Default A-Z
            }
            ;

            var something = query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            var totalNumberBooks = query.Count();

            var someObject = new
            {
                Books = something,
                TotalBooks = totalNumberBooks
            };

            return Ok(someObject);
        }

        [HttpGet("GetBookTypes")]
        public IActionResult GetBookTypes()
        {
            var bookTypes = _amazonContext.Books
                .Select(b => b.Category)
                .Distinct()
                .ToList();

            return Ok(bookTypes);
        }

        [HttpGet("GetBook/{id}")]
        public IActionResult GetBook(int id)
        {
            var book = _amazonContext.Books.FirstOrDefault(b => b.BookID == id);
            if (book == null)
            {
                return NotFound(new { message = "Book not found" });
            }
            return Ok(book);
        }

        [HttpPost("Add")]
        public IActionResult AddBook([FromBody] Book newBook)
        {
            _amazonContext.Books.Add(newBook);
            _amazonContext.SaveChanges();
            return Ok(newBook);
        }

        [HttpPut("Update/{BookID}")]
        public IActionResult UpdateBook(int BookID, [FromBody] Book updatedBook)
        {
            var existingBook = _amazonContext.Books.Find(BookID);
            if (existingBook == null)
            {
                return NotFound(new { message = "Book not found" });
            }
            // Update the properties of the existing book with the values from updatedBook
            existingBook.Title = updatedBook.Title;
            existingBook.Author = updatedBook.Author;
            existingBook.Publisher = updatedBook.Publisher;
            existingBook.ISBN = updatedBook.ISBN;
            existingBook.Classification = updatedBook.Classification;
            existingBook.Category = updatedBook.Category;
            existingBook.PageCount = updatedBook.PageCount;
            existingBook.Price = updatedBook.Price;

            _amazonContext.Books.Update(existingBook);
            _amazonContext.SaveChanges();
            return Ok(existingBook);
        }

        [HttpDelete("Delete/{BookID}")]
        public IActionResult DeleteBook(int BookID)
        {
            var book = _amazonContext.Books.Find(BookID);
            if (book == null)
            {
                return NotFound(new { message = "Book not found" });
            }
            _amazonContext.Books.Remove(book);
            _amazonContext.SaveChanges();
            return NoContent();
        }
    }
}
