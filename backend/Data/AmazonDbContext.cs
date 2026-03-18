using Microsoft.EntityFrameworkCore;

namespace backend.Data
{
    public class AmazonDbContext : DbContext
    {
        public AmazonDbContext(DbContextOptions<AmazonDbContext> options) : base(options)
        {
        }

        public DbSet<Book> Books { get; set; } 
    }
}
