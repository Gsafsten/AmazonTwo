using backend.Data;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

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
        public IActionResult GetBookTypes ()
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
    }
}
