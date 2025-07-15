namespace JsonDatabaseAPI.Models
{
    public class Administrador
    {
        public int Id { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Nombre { get; set; }
        public string Apellidos { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
