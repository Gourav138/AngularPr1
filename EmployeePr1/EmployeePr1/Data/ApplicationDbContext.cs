using EmployeePr1.Model;
using Microsoft.EntityFrameworkCore;

namespace EmployeePr1.Data
{
    public class ApplicationDbContext:DbContext

    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext>options):base(options)
        {
            
        }
        public DbSet<Employee>Employees { get; set; }
    }
}
