import React , {useCallback , useEffect} from "react";
import { useForm, useWatch } from "react-hook-form";
import {Button , RTE , Input , Select } from "../index";
import appwriteService from "../../appwrite/config";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

function PostForm({post}){ 

    const {register, handleSubmit, setValue ,
        control, getValues, reset} = useForm({
            defaultValues: {
            title: "",
            slug: "",
            content: "",
            status: "active",
            },
        });

    const title = useWatch({
        control,
        name: "title",
    });

    useEffect(() => {
        if (post) {
            reset({
                title: post.title,
                slug: post.$id,
                content: post.content,
                status: post.status,
            });
        }
    }, [post, reset]);

    const navigate = useNavigate();
    const userData = useSelector(state => state.auth.userData);

    const submit = async(data) => {

        if(post){
            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;
            
            if(file){
                await appwriteService.deleteFile(post.featuredImage);
            }

            const dbPost = await appwriteService.updatePost(post.$id , {
                ...data , featuredImage: file ? file.$id : undefined
            });

            if(dbPost){
                navigate(`/post/${dbPost.$id}`);
            }
        }
        else{
            const file = await appwriteService.uploadFile(data.image[0]);

            if(file){
                const fileId = file.$id;
                data.featuredImage = fileId;

                const dbPost = await appwriteService.createPost({
                    ...data,
                    userId: userData?.$id
                });

                if(dbPost){
                    navigate(`/post/${dbPost.$id}`);
                }else{
                    console.log("Failed to create post");
                }
            }
        }

    }

    const slugTransfer = useCallback((value) => {
        if(value && typeof value === "string")
            return value
            .trim()
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w-]/g, "");
        
            return "";
    }, []);

    useEffect(() => {
        if (!post && title) {
            setValue("slug", slugTransfer(title));
        }
    }, [title, post, setValue, slugTransfer]);


    return(
        <form onSubmit={handleSubmit(submit)} className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-8 bg-gradient-to-b from-slate-50 to-slate-100 rounded-xl shadow-lg max-w-7xl mx-auto">
            {/* Left Side: Title, Slug, Content */}
            <div className="lg:col-span-2">
                <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                        <span className="w-1 h-8 bg-blue-500 rounded mr-3"></span>
                        Post Details
                    </h2>
                    
                    <div className="space-y-5">
                        <Input
                            label="Title :"
                            placeholder="Enter your post title..."
                            className="mb-4"
                            {...register("title", { required: true })}
                        />
                        <Input
                            label="Slug :"
                            placeholder="auto-generated-slug"
                            className="mb-4"
                            {...register("slug", { required: true })}
                            onInput={(e) => {
                                setValue("slug", slugTransfer(e.currentTarget.value), { shouldValidate: true });
                            }}
                        />
                    </div>

                    <div className="mt-6">
                        <label className="block text-sm font-semibold text-slate-700 mb-3">
                            Content :
                        </label>
                        <div className="bg-slate-50 rounded-lg border border-slate-300 overflow-hidden">
                            <RTE label="" name="content" control={control} defaultValue={getValues("content")} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side: Featured Image and Settings */}
            <div className="lg:col-span-1">
                <div className="sticky top-8 space-y-5">
                    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Featured Image</h3>
                        <Input
                            label="Upload Image :"
                            type="file"
                            className="mb-4"
                            accept="image/png, image/jpg, image/jpeg, image/gif"
                            {...register("image", { required: !post })}
                        />
                        {post && (
                            <div className="w-full mb-4 overflow-hidden rounded-lg border-2 border-slate-300 shadow-md hover:shadow-lg transition-shadow">
                                <img
                                    src={appwriteService.getFileView(post.featuredImage)}
                                    alt={post.title}
                                    className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                        )}
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Settings</h3>
                        <Select
                            options={["active", "inactive"]}
                            label="Status"
                            className="mb-4"
                            {...register("status", { required: true })}
                        />
                        <Button 
                            type="submit" 
                            bgColor={post ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"} 
                            className="w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                            {post ? "✓ Update Post" : "+ Create Post"}
                        </Button>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default PostForm;