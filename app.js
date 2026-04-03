const discussions = JSON.parse(localStorage.getItem("discussions")) || [];
const form = document.getElementById("form")
const leftPanelSpace = document.getElementById("left-panel-space")
const addDiscussionBtn = document.getElementById("add-discussion") 
const viewDiscussion = document.getElementById("view-discussion")
const question = document.getElementById("question")
const resolveBtn = document.getElementById("resolve")
const response = document.getElementById("response")
const rightPanel = document.getElementById("right-panel")
const searchInp = document.getElementById("search-inp")
const favBtnHtml = document.getElementById("fav-btn")


// function for text highlight
function highlightText(text, search) {
    if (!search) return text;
    const regex = new RegExp(`(${search})`, "gi");
    return text.replace(regex, `<mark>$1</mark>`);
}

// Search in input value
searchInp.addEventListener("input", () => {
    leftPanelSpace.replaceChildren();
    let searchedValue = searchInp.value.toLowerCase();
    let filteredDiscussions = searchedValue === ""
        ? discussions
        : discussions.filter(obj =>
            obj.subject.toLowerCase().includes(searchedValue) ||
            obj.text.toLowerCase().includes(searchedValue)
        );
    if(filteredDiscussions.length > 0) {
        filteredDiscussions.forEach((el, index) => {
            const highlightedObj = {
                ...el,
                subject: highlightText(el.subject, searchedValue),
                text: highlightText(el.text, searchedValue)
            };

            showDisscussion(highlightedObj, index, filteredDiscussions);
        })
    }
    else {
        let noResultFound = document.createElement("h2");
        noResultFound.innerText = "No Result Found !!";
        leftPanelSpace.appendChild(noResultFound);
    }
});

// click on fav btn
favBtnHtml.addEventListener("click", ()=>{
    leftPanelSpace.replaceChildren();
    let filteredDiscussions = discussions.filter((obj, index, discussions) =>
        obj.resolve == true
    )
    filteredDiscussions.forEach((el, index, filteredDiscussions)=>{
        showDisscussion(el, index, filteredDiscussions);
    })
})

// click on add discussion
addDiscussionBtn.addEventListener("click", (e)=>{
    question.replaceChildren();
    response.replaceChildren();
    form.classList.add("viewForm")
    form.classList.remove("form-none")
});

// handling form
form.addEventListener("submit", (e)=>{
    const subject = document.getElementById("subject").value;
    const text = document.getElementById("text").value;
    if(!subject || !text) return;
    const myObj = {subject, text, date: new Date(), resolve: false, upVote:0, downVote:0, response: []}
    discussions.push(myObj);
    localStorage.setItem("discussions", JSON.stringify(discussions))
    form.reset();
})

// function to calculate date
function calDate(myObj){
    let finalDate;
    const diffInMs = new Date() - new Date(myObj.date);
    const diffInSeconds = Math.floor(diffInMs / 1000);
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);
    const diffInWeeks = Math.floor(diffInDays / 7);
    
    if (diffInWeeks >= 1) {
        finalDate = diffInWeeks + "w ago";
    }
    else if (diffInDays >= 1) {
        finalDate = diffInDays + "d ago";
    } 
    else if (diffInHours >= 1) {
        finalDate = diffInHours + "h ago";
    } 
    else if (diffInMinutes >= 1) {
        finalDate = diffInMinutes + "min ago";
    } 
    else {
        finalDate = "0s ago";
    }
    return finalDate; 
}

// function to showing discussion 
function showDisscussion(el, index, discussions){
    const div = document.createElement("div");
    const sub = document.createElement("h3");
    const text = document.createElement("p");
    const viewBtn = document.createElement("button");
    const favBtn = document.createElement("span")
    const myFav = document.createElement("span")
    const upVote = document.createElement("span")
    const downVote = document.createElement("span")
    const upVoteCount = document.createElement("span")
    const downVoteCount = document.createElement("span")
    const added = document.createElement("span")
    const date = document.createElement("span")

    viewBtn.innerText = "View";
    sub.innerHTML = el.subject;
    text.innerHTML = el.text;
    favBtn.innerText = "♡"
    myFav.innerText = "♥" 
    upVote.innerText = "⬆"
    downVote.innerText = "⬇"
    upVoteCount.innerText = el.upVote
    downVoteCount.innerText = el.downVote
    // added.innerText = "added"
    date.innerText = calDate(el);
    setInterval(()=>{
        date.innerText = calDate(el);
    }, 1000*60)
    
    viewBtn.classList.add("viewBtn")
    text.classList.add("text")
    sub.classList.add("subject")
    div.classList.add("topic")
    favBtn.classList.add("empty-fav")
    myFav.classList.add("my-fav")
    upVote.classList.add("up-vote")
    downVote.classList.add("down-vote")
    upVoteCount.classList.add("up-vote-count")
    date.classList.add("date")

    div.append(sub, text, viewBtn);
    if(!el.resolve) div.appendChild(favBtn)
    if(el.resolve) div.appendChild(myFav); 
    div.append(upVote, upVoteCount, downVote, downVoteCount, date) 
    leftPanelSpace.appendChild(div);
    
    viewBtn.addEventListener("click", (e) => {
        viewBtnHandler(el,index, discussions);
    })

    favBtn.addEventListener("click", () => {
        el.resolve = true;
        div.removeChild(favBtn);
        div.appendChild(myFav);
        localStorage.setItem("discussions", JSON.stringify(discussions))
    })

    myFav.addEventListener("click", () => {
        el.resolve = false;
        div.removeChild(myFav);
        div.appendChild(favBtn);
        localStorage.setItem("discussions", JSON.stringify(discussions))
    })

    upVote.addEventListener("click", ()=>{
        el.upVote++;
        upVoteCount.innerText++;
        upVote.classList.add("stop-upvote")
        downVote.classList.add("stop-downvote")
        localStorage.setItem("discussions", JSON.stringify(discussions))
    })

    downVote.addEventListener("click", ()=>{
        el.downVote--;
        downVoteCount.innerText--;
        downVote.classList.add("stop-downvote")
        upVote.classList.add("stop-upvote")
        localStorage.setItem("discussions", JSON.stringify(discussions))
    })
}

// function of user response
function userResponse(el, discussions){
    const heading1 = document.createElement("h4");
    const heading2 = document.createElement("h3")
    const hr = document.createElement("hr")
    let InputName = document.createElement("input")
    const InputComment = document.createElement("textArea")
    const submitResponse = document.createElement("button")
    const commentSection = document.createElement("div")

    heading1.innerText = "Response"
    heading2.innerText = "Add Response"
    submitResponse.innerText = "Submit"
    response.append(heading1)
    // response.appendChild(hr)
    InputName.classList.add("form-input")
    InputComment.classList.add("form-textarea-view")
    submitResponse.classList.add("submitBtn")
    commentSection.className = "comment-section"

    InputName.setAttribute("placeholder", "Enter the name")
    InputComment.setAttribute("placeholder", "Enter the comment")
    let noCommentAvailable = document.createElement("h3")
    
    // showing name, response in right side
    if(el.response.length === 0){
        noCommentAvailable.innerText = "No Responses Available !!"
        commentSection.append(noCommentAvailable)
    }
    el.response.forEach((res, index)=>{
        let userName = document.createElement("h4")
        let userResponse = document.createElement("p")
        let hr = document.createElement("hr")
        userName.innerText = res.name
        userResponse.innerText = res.comment
        commentSection.append(userName, userResponse, hr)
    })
    
    response.append(commentSection, heading2, InputName, InputComment, submitResponse)

    // submit resoponse
    submitResponse.addEventListener("click", () => {
        if(InputName.value  && InputComment.value){
            noCommentAvailable.remove();
            el.response.push({name: InputName.value, comment: InputComment.value})
            localStorage.setItem("discussions", JSON.stringify(discussions));
            let name = document.createElement("h4")
            let comm = document.createElement("p")
            let hr = document.createElement("hr")
            name.innerText = InputName.value
            comm.innerText = InputComment.value
            commentSection.prepend(hr)
            commentSection.prepend(comm)
            commentSection.prepend(name)
            InputName.value = "";
            InputComment.value = "";
        }
    })
}

// function for resolve button
function resolveBtnHandler(el, index, discussions){
    discussions.splice(index, 1);
    localStorage.setItem("discussions", JSON.stringify(discussions));
    location.reload();
}

// function for viewBtn handler
function viewBtnHandler(el,index, discussions){
    question.replaceChildren();
    response.replaceChildren();
    form.classList.add("form-none")

    let sub = document.createElement("h3");
    let text = document.createElement("p");
    const resolveBtn = document.createElement("button")

    resolveBtn.innerText = "Resolve"
    sub.innerText = el.subject;
    text.innerText = el.text;

    sub.classList.add("subject")
    text.classList.add("text")
    resolveBtn.classList.add("resolve-btn")

    question.appendChild(sub)
    question.appendChild(text)
    question.appendChild(resolveBtn)
    userResponse(el, discussions)

    // resolve button clicked
    resolveBtn.addEventListener("click", ()=>{
        resolveBtnHandler(el, index, discussions)
    })
}

// showing discussion in left-panel
discussions.forEach((el, index, discussions) => {
    showDisscussion(el, index, discussions);
})
