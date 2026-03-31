interface PaginationProps {
    currentPage: number;
    totalPages: number;
    pageSize: number;
    onPageChange: (newPage: number) => void;
    onPageSizeChange: (newPageSize: number) => void;
}

const Pagination = ({ currentPage, totalPages, pageSize, onPageChange, onPageSizeChange }: PaginationProps) => {
    return(
        <div className="d-flex align-items-center gap-2 mt-4">
                <button 
                    className="btn btn-secondary"
                    onClick={() => onPageChange(currentPage - 1)} 
                    disabled={currentPage === 1}
                >
                    Previous
                </button>

                {[...Array(totalPages)].map((_, num) => (
                    <button 
                        key={num} 
                        className={`btn ${currentPage === num + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => onPageChange(num + 1)} 
                        disabled={currentPage === num + 1}
                    >
                        {num + 1}
                    </button>
                ))}

                <button 
                    className="btn btn-secondary"
                    onClick={() => onPageChange(currentPage + 1)} 
                    disabled={currentPage === totalPages}
                >
                    Next
                </button>

                <div className="ms-auto">
                    <label className="me-2">Books per page:</label>
                    <select 
                        className="form-select d-inline-block w-auto"
                        value={pageSize} 
                        onChange={(e) => {
                            onPageSizeChange(Number(e.target.value));
                            onPageChange(1); // Reset to page 1 when resizing
                        }}
                    >
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="20">20</option>
                    </select>
                </div>
            </div>
    );
}

export default Pagination;