namespace JsonDatabaseAPI.Models
{
    public class Producto
    {
        public int Id { get; set; }
        public string CodigoBarras { get; set; }
        public string Descripcion { get; set; }
        public string TamanoPorcion { get; set; }
        public decimal EnergiaKcal { get; set; }
        public decimal GrasaG { get; set; }
        public decimal SodioMg { get; set; }
        public decimal CarbohidratosG { get; set; }
        public decimal ProteinaG { get; set; }
        public string Vitaminas { get; set; }
        public decimal CalcioMg { get; set; }
        public decimal HierroMg { get; set; }
        public bool Aprobado { get; set; }
    }
}
