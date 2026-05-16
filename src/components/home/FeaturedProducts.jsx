import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowRight } from 'lucide-react';
import { useImagePreload } from '../../lib/ImagePreloadContext';

const FeaturedProducts = () => {
    const { allProducts = [] } = useSelector((state) => state.productList);
    const { getImageUrl } = useImagePreload();

    // Get a subset of products to feature
    const featured = allProducts.slice(0, 4);

    if (featured.length === 0) return null;

    return (
        <section className="w-full py-16 sm:py-20 bg-slate-50/50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="flex justify-center">
                        <div className="flex items-center gap-2 text-rose-600 text-[10px] font-black uppercase tracking-[0.4em]">
                            <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                            </svg>
                            Shop Now
                        </div>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase leading-none">
                        Our <span className="text-slate-400">Products.</span>
                    </h2>
                    <p className="text-slate-500 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
                        Check out our selection of printers and scanners
                    </p>
                    <div className="mt-8">
                        <Link 
                            to="/shop/" 
                            className="group inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-rose-600 transition-all duration-300 shadow-xl"
                        >
                            See All Products <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Product List (Alternating Pattern) */}
                <div className="flex flex-col gap-10 sm:gap-16">
                    {featured.map((product, index) => {
                        const isEven = index % 2 === 0;
                        
                        // Clean up unwanted SEO text from the description
                        const cleanDescription = (product.description || "")
                            .replace(/<p>wireless(?:&nbsp;| )all-in-one(?:&nbsp;| )printer.*?<\/p>/gi, '')
                            .replace(/wireless&nbsp;all-in-one&nbsp;printer.*?everyday&nbsp;document&nbsp;printing/gi, '')
                            .replace(/<p>This printer is intended to work only with cartridges.*?<\/p>/gi, '')
                            .replace(/<p>This is an HP\+ enabled printer.*?<\/p>/gi, '')
                            .replace(/<p>[^<]*Fast, reliable and high-quality printing solution.*?<\/p>/gi, '')
                            .replace(/Fast, reliable and high-quality printing solution for your home and office needs\.?/gi, '')
                            .replace(/<p>[^<]*Increase productivity with this high-performance.*?<\/p>/gi, '')
                            .replace(/Increase productivity with this high-performance black-and-white printer in an award-winning compact design\.?/gi, '')
                            .replace(/<p>[^<]*Experience fast two-sided printing and reliable Wi-Fi.*?<\/p>/gi, '')
                            .replace(/Experience fast two-sided printing and reliable Wi-Fi with self-reset.*?most trusted printer brand\.?/gi, '')
                            .replace(/<p>[^<]*HP(?:'|’)?s wireless all-in-one color photo printer.*?<\/p>/gi, '')
                            .replace(/HP(?:'|’)?s wireless all-in-one color photo printer.*?borderless photos\.?/gi, '');
                        
                        return (
                            <div 
                                key={product._id} 
                                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} bg-white rounded-[3rem] overflow-hidden shadow-xl shadow-slate-200/20 border border-slate-100 hover-lift transition-all hover:scale-[1.02]`}
                            >
                                {/* Image Column */}
                                <div className="w-full md:w-2/5 relative min-h-[300px] bg-slate-50 flex items-center justify-center p-8 group">
                                    <span className="absolute top-6 left-6 z-10 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse"></div> In Stock
                                    </span>
                                    <img 
                                        src={getImageUrl(product) || '/printer-without-bg.png'} 
                                        alt={product.title}
                                        className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>

                                {/* Content Column */}
                                <div className="w-full md:w-3/5 p-8 sm:p-12 flex flex-col justify-center">
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="h-[2px] w-8 bg-rose-600"></div>
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                            {product.sku || `PRN-${product._id?.slice(-8).toUpperCase()}`}
                                        </span>
                                    </div>

                                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 mb-4 tracking-tight uppercase">
                                        {product.title}
                                    </h3>
                                    
                                    <div className="text-slate-500 text-sm sm:text-base font-medium mb-8 line-clamp-3 leading-relaxed" dangerouslySetInnerHTML={{__html: cleanDescription}} />

                                    {/* Features / Tags */}
                                    <div className="flex flex-wrap gap-2 mb-10">
                                        {(product.tags || ['Wireless', 'All-in-One', 'Energy Star']).map((tag) => (
                                            <span key={tag} className="bg-slate-50 text-slate-600 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl border border-slate-100">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between mt-auto border-t border-slate-50 pt-8">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Our Price</span>
                                            <span className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tighter">
                                                ${product.price}
                                            </span>
                                        </div>
                                        
                                        <Link 
                                            to={`/product/${product._id}/`} 
                                            className="group inline-flex items-center gap-3 bg-rose-600 text-white px-6 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest hover:bg-rose-500 transition-all shadow-xl shadow-rose-200"
                                        >
                                            View Product <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
