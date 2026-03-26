import { useState } from "react";
import Welcome from "../components/Welcome";
import CategoryFilter from "../components/CategoryFilter";
import BookList from "../components/BookList";
import CartSummary from "../components/CartSummary";

function ProjectsPage() {

    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    return(<div className='container'>
        <CartSummary />
        <Welcome />
      <div className='row'>
        <div className='col-md-3'>
          <CategoryFilter selectedCategories={selectedCategories} setSelectedCategories={setSelectedCategories} />
        </div>
        <div className='col-md-9'>
          <BookList selectedCategories={selectedCategories} />
        </div>
      </div>
    </div>);
}

export default ProjectsPage;