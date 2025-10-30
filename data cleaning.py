import pandas as pd

# Load the original social media data
df = pd.read_csv('socialMedia.csv')

# Group by Platform and PostType, calculate average Likes
avg_by_platform_type = df.groupby(['Platform', 'PostType'])['Likes'].mean().reset_index()
avg_by_platform_type.columns = ['Platform', 'PostType', 'AvgLikes']
avg_by_platform_type['AvgLikes'] = avg_by_platform_type['AvgLikes'].round(2)
avg_by_platform_type.to_csv('SocialMediaAvg.csv', index=False)

# Group by Date, calculate average Likes
avg_by_date = df.groupby('Date')['Likes'].mean().reset_index()
avg_by_date.columns = ['Date', 'AvgLikes']
avg_by_date['AvgLikes'] = avg_by_date['AvgLikes'].round(2)
avg_by_date.to_csv('SocialMediaTime.csv', index=False)