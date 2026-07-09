import os
import sys
import django


sys.path.append(os.path.join(os.path.abspath(os.path.dirname(__file__)), '..'))

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "wey_backend.settings")

django.setup()

from account.models import User

users = User.objects.all()

for user in users:
    user.people_you_may_know.clear()


    print("User:", user)
    

    for friend in user.friends.all():
        print("  Friend:", friend)
        for friendsfriend in friend.friends.all():
            if friendsfriend not in user.friends.all() and friendsfriend != user:
                print('Suggestion:', friendsfriend)
                user.people_you_may_know.add(friendsfriend)
                print(list(user.people_you_may_know.all()))
                user.save()

    print("-" * 20)    
