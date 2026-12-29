"""Block until all 28 timing runs and 6 gust runs are saved."""
import glob, time
while len(glob.glob("/tmp/wp_shed_*.npy")) < 28 or len(glob.glob("/tmp/wp_noise_*.npy")) < 6:
    time.sleep(10)
time.sleep(5)
print("ready")
