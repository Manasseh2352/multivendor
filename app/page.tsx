import Nav from "@/components/Nav";
import Products from "@/components/Products";



export default async function Page() {


  return (
    <div>
      <Nav />
      <div className="pt-24 pb-12">

        {/* Products Section */}
        <div className="container mx-auto px-8 py-12">
          <Products />
        </div>

      </div>
    </div>
  );
}