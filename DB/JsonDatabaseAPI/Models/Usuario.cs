namespace JsonDatabaseAPI.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string TipoUsuario { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
