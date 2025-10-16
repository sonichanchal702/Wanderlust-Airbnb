const Listing= require("../models/listing.js");
module.exports.index= async (req,res) =>{
    const allListings= await Listing.find({});
    res.render("listings/index.ejs",{allListings});
    };

module.exports.renderNewForm=async( req,res)=>{
    res.render("listings/new")

}
module.exports.showListing=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({path:"reviews",populate:{
      path:"author",
    },
  })
  .populate("owner");
    
    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings"); // ✅ return prevents further execution
    }
    res.render("listings/show.ejs", { listing }); // ✅ only runs if listing exists
}
module.exports.createListing=async (req, res) => {
    let url=req.file.path;
    let filename= req.file.filename;
    const newListing= new Listing(req.body.listing);
    newListing.owner=req.user._id;
    newListing.image={url,filename};
    await newListing.save();
    req.flash("success","new listing created");
    res.redirect("/listings");
}
module.exports.renderEditForm= async(req,res) =>{
     let {id}= req.params;
    const listing= await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found");
        return res.redirect("/listings"); // ✅ return prevents further execution
    }
    let originalImageUrl= listing.image.url;
    originalImageUrl=originalImageUrl.replace("/upload","/upload/w_250");
    res.render("listings/edit.ejs", { listing , originalImageUrl});

}
module.exports.updateListing=async(req,res)=>{
  
  if(!req.body.listing){
    throw new ExpressError(400,"Send valid data for listing");
  }
    let{ id }= req.params;
    let listing= await Listing.findByIdAndUpdate(id,{...req.body.listing});
    if (typeof req.file !== "undefined") {
  let url = req.file.path;
  let filename = req.file.filename; // ✅ define filename properly
  listing.image = { url, filename };
  await listing.save();
}

    req.flash("success", "Successfully updated a listing");
    res.redirect(`/listings/${id}`);

}
module.exports.destroyListing=async(req,res)=>{
    let {id}= req.params;
    let deletedListing= await Listing.findByIdAndDelete(id);
    req.flash("success", "Successfully deleted the listing");
    res.redirect("/listings");

}