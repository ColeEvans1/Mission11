using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Mission11.API.Data;

namespace Mission11.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class BookController : ControllerBase
    {
        private BookDbContext _bookContext;

        public BookController(BookDbContext temp) 
        {
            _bookContext = temp;
        }

        [HttpGet("AllBooks")]
        public IActionResult GetBooks(int pageNum = 1, int pageSize = 5, string sortOrder = "asc", [FromQuery] List<string>? bookCategories = null)
        {

            var query = _bookContext.Books.AsQueryable();

            //Book Categories
            if (bookCategories != null && bookCategories.Any()) 
            {
                query = query.Where(b => bookCategories.Contains(b.Category));
            }

            // Sorting
            query = sortOrder == "desc"
                ? query.OrderByDescending(b => b.Title)
                : query.OrderBy(b => b.Title);

            // Total count before pagination
            var totalBooks = query.Count();    //maybe move this?

            // Pagination
            var books = query
                .Skip((pageNum - 1) * pageSize)
                .Take(pageSize)
                .ToList();

            return Ok(new
            {
                books,
                totalBooks
            });
        }

        //public IEnumerable<Book> GetOtherProjects()
        //{
        //    var something = _bookContext.Projects.Where(b => b.ProjectFunctionalityStatus == "Functional").ToList();
        //    return something;
        //}
        [HttpGet("GetBookCategories")]
        public IActionResult GetBookCategories()
        {
            var bookCategories = _bookContext.Books
                .Select(b => b.Category)
                .Distinct()
                .ToList();

            return Ok(bookCategories);
        }

    }
}
