import './cover.css'
import Nigel from './Nigel';

const Caleb = () => {
    return (
        <>
            <body className="d-flex h-100 text-center text-white bg-dark"></body>
            <div className="cover-container d-flex w-100 h-100 p-3 mx-auto flex-column">
                <header className="mb-auto">
                    <div>
                        <h3 className="float-md-start mb-0">Cover</h3>
                        <nav className="nav nav-masthead justify-content-center float-md-end">
                        </nav>
                    </div>
                </header>

                <main className="px-3">
                    <h1 className="visually-hidden">Features examples</h1>
                    <div className="container px-4 py-5" id="featured-3">
                        <h2 className="pb-2 border-bottom">Columns with icons</h2>
                        <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">
                          <Nigel title="pogi"/>
                             <Nigel title="cute"/>
                                <Nigel title="daks"/>
                       
                        </div>
                    </div>
                </main>


            </div>
        </>
    );
}

export default Caleb;