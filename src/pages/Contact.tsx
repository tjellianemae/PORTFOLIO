function Contact(){
    return(
        <main>
            <h1>Contact Me</h1>

            <div className="contact-layout">
                <div className="card contact-info">
                    <h3>Get in touch</h3>
                    <p><b>Email</b>: tjellianemae@gmail.com</p>
                    <p><b>Github</b>: tjellianemae</p>
                </div>

                <form>
                    <label>Name</label>
                    <input type="text"/>

                    <label>Email</label>
                    <input type="email"/>

                    <label>Message</label>
                    <textarea rows= {4} />

                    <button type="button" >Submit</button>
                </form>
            </div>

        </main>
    );
}

export default Contact;