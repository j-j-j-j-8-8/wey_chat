import os
import sys
import django


sys.path.append(os.path.join(os.path.abspath(os.path.dirname(__file__)), '..'))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "wey_backend.settings")

django.setup()

from post.models import Post, Trend
from collections import Counter
from datetime import timedelta
from django.utils import timezone

def extract_hashtags(text, trends):
    for word in text.split():
        if word[0] == 'a' and word[1] == 'd':
            trends.append(word[2:])
    return trends

for trend in Trend.objects.all():
    trend.delete()

trends = []
this_hour = timezone.now().replace(minute=0, second=0, microsecond=0)
twenty_four_hours = this_hour - timedelta(hours=24)

print(this_hour)
print(twenty_four_hours)


for post in Post.objects.filter(created_at__gte=twenty_four_hours).filter(is_private=False):
    hashtags = extract_hashtags(post.body, trends)
    
for trend in Counter(trends).most_common(10):
    Trend.objects.create(hashtag=trend[0], occurences=trend[1])

