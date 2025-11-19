import Image from "next/image"

const layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='flex min-h-screen '>
            <section className='bg-[#EA6365] w-1/2 pt-13 px-15 hidden lg:flex xl:w-2/5'>
                <div className='text-white flex flex-col max-h-[800px] max-w-[430px] space-y-12'>
                    <img src="/assets/icons/logo-full.svg" alt="favicon" width={150} height={40} className='h-auto' />
                    <div className=''>
                        <h1 className='h1'>Manage your files the best way</h1>
                        <p className='body-1'>Awesome, we've created the perfect place for you to store all your documents.</p>
                    </div>
                    <div className='flex justify-center items-center'>

                        <img className='transition-all hover:rotate-2 hover:scale-105'
                            src="/assets/images/files.png" alt="Illustration" width={250} height={250} />
                    </div>
                </div>
            </section>

            <section className="flex flex-1 flex-col items-center bg-white p-4 py-10 lg:justify-center lg:p-10 lg:py-0">
                <div className="mb-16 lg:hidden">
                    <Image
                        src="/assets/icons/logo-full-brand.svg"
                        alt="logo"
                        width={224}
                        height={82}
                        className="h-auto w-[200px] lg:w-[250px]"
                    />
                </div>

                {children}
            </section>
        </div>
    )
}

export default layout