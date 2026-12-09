let toastBox = document.getElementById('toastBox');

let successMsg = `<i class="fa-solid fa-circle-check"></i>Success! Your action was completed successfully.`;
let errorMsg = `<i class="fa-solid fa-circle-xmark"></i>Error! Something went wrong. Please try again.`;
let invalidMsg = ` <i class="fa-solid fa-circle-exclamation"></i>Invalid input! Please check your data and try again.`;

function showToast(message) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerHTML = message;
    toastBox.appendChild(toast);
    
    if(message.includes('Success')) {
        toast.classList.add('success');
    }
    if(message.includes('Error')) {
        toast.classList.add('error');
    }
    if(message.includes('Invalid')) {
        toast.classList.add('invalid');
    }

    setTimeout(() => {
        toast.remove();
    }, 3000);
}