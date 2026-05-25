function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let i = 0; i < cookies.length; i++) {
            const cookie = cookies[i].trim();
            if (cookie.substring(0, name.length + 1) === (name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

$.ajaxSetup({
    beforeSend: function(xhr) {
        xhr.setRequestHeader("X-CSRFToken", getCookie('csrftoken'));
    }
});

function like(url, id, $btn) {
    $btn.prop('disabled', true);   
    $.post(url, JSON.stringify(id))
        .done(data => {
            $btn.find('.likes-count').text(data.new_rating);
            $btn.toggleClass('active', data.liked); 
        })
        .fail(xhr => {
            alert(xhr.status === 403 ? 'Войдите!' : 'Ошибка');
        })
        .always(() => {
            $btn.prop('disabled', false);
        });
}

$(function() {
    $('.like-question-btn').click(function() {
        like('/api/question-like/', {question_id: $(this).data('id')}, $(this));
    });
    $('.like-answer-btn').click(function() {
        like('/api/answer-like/', {answer_id: $(this).data('id')}, $(this));
    });
});